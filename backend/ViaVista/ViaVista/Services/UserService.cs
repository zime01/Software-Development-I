using ViaVista.Data.DTOs;
using ViaVista.Data.Models;
using ViaVista.Interfaces.Repositories;
using ViaVista.Interfaces.Services;
using ViaVista.Helpers;
using Microsoft.EntityFrameworkCore;

namespace ViaVista.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;

        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public UserResponseDTO RegisterUser(CreateUserDTO dto)
        {
            
            var existingUser = _userRepository.GetUserByEmail(dto.Email);
            if (existingUser != null)
            {

                throw new InvalidOperationException("Email is already registered.");
            }


            var hashedPassword = PasswordHelper.HashPassword(dto.Password);

           
            var user = new Users
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Password = hashedPassword, 
                Phone = dto.Phone,
                Address = dto.Address,
                BirthDate = dto.BirthDate,
                RegistrationDate = DateTime.UtcNow
            };

            
            _userRepository.AddUser(user);
            _userRepository.SaveChanges();
            return new UserResponseDTO
            {
                UserID = user.UserID,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Phone = user.Phone,
                Address = user.Address,
                BirthDate = user.BirthDate ?? default(DateTime),
                RegistrationDate = user.RegistrationDate,
                ProfilePictureUrl = user.ProfilePictureUrl 
            };

        }

        public UserResponseDTO LoginUser(LoginUserDTO dto)
        {
            
            var user = _userRepository.GetUserByEmail(dto.Email);
            if (user == null)
            {
                throw new UnauthorizedAccessException("Invalid email or password.");
            }

           
            if (!PasswordHelper.VerifyPassword(user.Password, dto.Password))
            {
                throw new UnauthorizedAccessException("Invalid email or password.");
            }

            return new UserResponseDTO
            {
                UserID = user.UserID,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Phone = user.Phone,
                Address = user.Address,
                BirthDate = user.BirthDate ?? default(DateTime),
                RegistrationDate = user.RegistrationDate,
                ProfilePictureUrl = user.ProfilePictureUrl 
            };
        }

    }
}
