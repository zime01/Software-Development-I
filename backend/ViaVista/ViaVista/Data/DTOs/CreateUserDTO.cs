using System.ComponentModel.DataAnnotations;

namespace ViaVista.Data.DTOs
{
    public class CreateUserDTO
    {
        [Required]
        public string FirstName { get; set; }

        [Required]
        public string LastName { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        [MinLength(6)]
        public string Password { get; set; }

        public string CaptchaToken { get; set; }

        public string? Phone { get; set; }
        public string? Address { get; set; }

        public string ProfilePictureUrl { get; set; }
        [Required]
        public DateTime BirthDate { get; set; }
    }
}
