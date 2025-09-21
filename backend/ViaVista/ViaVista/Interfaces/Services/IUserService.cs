using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Interfaces.Services
{
    public interface IUserService
    {
        UserResponseDTO RegisterUser(CreateUserDTO dto);

        UserResponseDTO LoginUser(LoginUserDTO dto);

    }
}
