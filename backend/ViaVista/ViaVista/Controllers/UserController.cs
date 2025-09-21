using Microsoft.AspNetCore.Mvc;
using ViaVista.Data.DTOs;
using ViaVista.Interfaces.Services;
using Microsoft.Extensions.Logging;
using Microsoft.AspNetCore.Authentication.Facebook;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using System.Security.Claims;
using ViaVista.Data.Models;
using ViaVista.Interfaces.Repositories;
using Microsoft.AspNetCore.Authorization;

namespace ViaVista.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly ILogger<UsersController> _logger;
        private readonly IUserRepository _userRepository;

        public UsersController(
             IUserService userService,
             ILogger<UsersController> logger,
             IUserRepository userRepository)
        {
            _userService = userService;
            _logger = logger;
            _userRepository = userRepository;
        }

        [HttpPost("register")]
        public async Task<IActionResult> RegisterAsync(CreateUserDTO dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new { Message = "Validation failed", Errors = ModelState });
            }
            var captchaToken = Request.Headers["captchaToken"].FirstOrDefault() ?? dto.CaptchaToken;

            var isCaptchaValid = await VerifyCaptcha(captchaToken);
            if (!isCaptchaValid)
                return BadRequest(new { Message = "CAPTCHA verification failed" });

            try
            {
                var userResponse = _userService.RegisterUser(dto);
                return Ok(new
                {
                    message = "User registered successfully",
                    user = userResponse
                });
            }
            catch (InvalidOperationException ex) when (ex.Message == "Email is already registered.")
            {
                return Conflict(ex.Message);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during user registration.");
                return StatusCode(500, new { Message = "An error occurred", Details = ex.Message });
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginUserDTO dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var userResponse = _userService.LoginUser(dto);

                // 👉 kreiraj claims
                var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, userResponse.UserID.ToString()),
            new Claim(ClaimTypes.Email, userResponse.Email),
            new Claim(ClaimTypes.Name, userResponse.FirstName + " " + userResponse.LastName)
        };

                var claimsIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

                var authProperties = new AuthenticationProperties
                {
                    IsPersistent = true, // zapamti session
                    ExpiresUtc = DateTimeOffset.UtcNow.AddHours(1)
                };

                // 👉 sign in
                await HttpContext.SignInAsync(
                    CookieAuthenticationDefaults.AuthenticationScheme,
                    new ClaimsPrincipal(claimsIdentity),
                    authProperties);

                return Ok(new
                {
                    message = "Login successful",
                    user = userResponse
                });
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during login.");
                return StatusCode(500, new { message = "An error occurred", details = ex.Message });
            }
        }

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return Ok(new { message = "Logged out" });
        }

        [HttpGet("signin-google")]
        public IActionResult SignInWithGoogle()
        {
            var properties = new AuthenticationProperties
            {
                RedirectUri = Url.Action("OAuthCallback", "Users", new { provider = "Google" })
            };
            return Challenge(properties, GoogleDefaults.AuthenticationScheme);
        }

        [HttpGet("signin-facebook")]
        public IActionResult SignInWithFacebook()
        {
            var properties = new AuthenticationProperties
            {
                RedirectUri = Url.Action("OAuthCallback", "Users", new { provider = "Facebook" })
            };
            return Challenge(properties, FacebookDefaults.AuthenticationScheme);
        }

        [HttpGet("signin-github")]
        public IActionResult SignInWithGitHub()
        {
            var properties = new AuthenticationProperties
            {
                RedirectUri = Url.Action("OAuthCallback", "Users", new { provider = "GitHub" })
            };
            return Challenge(properties, "GitHub");
        }

        [AllowAnonymous]
        [HttpGet("oauth-callback")]
        public async Task<IActionResult> OAuthCallback([FromQuery] string provider)
        {
            try
            {
                var result = await HttpContext.AuthenticateAsync(CookieAuthenticationDefaults.AuthenticationScheme);

                if (!result.Succeeded)
                {
                    return Unauthorized("Authentication failed.");
                }

                var claims = result.Principal.Identities.FirstOrDefault()?.Claims;
                var email = claims?.FirstOrDefault(c => c.Type == ClaimTypes.Email)?.Value;
                var name = claims?.FirstOrDefault(c => c.Type == ClaimTypes.Name)?.Value;

                var user = _userRepository.GetUserByEmail(email);
                if (user == null)
                {
                    var fullNameParts = name?.Split(' ', StringSplitOptions.RemoveEmptyEntries);
                    var firstName = fullNameParts?.Length > 0 ? fullNameParts[0] : "OAuthUser";
                    var lastName = fullNameParts?.Length > 1 ? string.Join(" ", fullNameParts.Skip(1)) : provider;

                    var newUser = new Users
                    {
                        FirstName = firstName,
                        LastName = lastName,
                        Email = email,
                        Password = "",
                        RegistrationDate = DateTime.UtcNow
                    };

                    _userRepository.AddUser(newUser);
                    _userRepository.SaveChanges();


                    user = newUser;
                }

                return Redirect($"http://localhost:5173/oauth-success?firstName={Uri.EscapeDataString(user.FirstName)}&email={Uri.EscapeDataString(user.Email)}");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error in OAuthCallback: {inner}", ex.InnerException?.Message);
                return StatusCode(500, new { message = "Internal server error", detail = ex.Message });
            }
        }

        [Authorize]
        [HttpPost("upload-profile-picture")]
        public async Task<IActionResult> UploadProfilePicture([FromForm] UserProfilePictureDTO dto)
        {
            if (dto.File == null || dto.File.Length == 0)
                return BadRequest("No file uploaded.");

            if (dto.File.Length > 5 * 1024 * 1024)
                return BadRequest("File too large. Max 5MB.");

            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png" };
            var extension = Path.GetExtension(dto.File.FileName).ToLower();
            if (!allowedExtensions.Contains(extension))
                return BadRequest("Invalid file type.");

            var uploadPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "profile-pictures");
            if (!Directory.Exists(uploadPath))
                Directory.CreateDirectory(uploadPath);

            var fileName = $"{Guid.NewGuid()}{extension}";
            var filePath = Path.Combine(uploadPath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await dto.File.CopyToAsync(stream);
            }

            var userEmail = User.FindFirstValue(ClaimTypes.Email);
            var user = _userRepository.GetUserByEmail(userEmail);
            if (user == null)
                return Unauthorized();

            user.ProfilePictureUrl = $"/profile-pictures/{fileName}";
            _userRepository.SaveChanges();

            return Ok(new { url = user.ProfilePictureUrl });
        }


        private async Task<bool> VerifyCaptcha(string token)
        {
            var secret = "6LeJKXErAAAAAN2B3C0rOQ3_sqiSvdhbYaoAffmE";
            using var client = new HttpClient();
            var response = await client.PostAsync(
                $"https://www.google.com/recaptcha/api/siteverify?secret={secret}&response={token}",
                null
            );
            var json = await response.Content.ReadAsStringAsync();
            return json.Contains("\"success\": true");
        }


    }
}

