using ViaVista.Data.Models;

namespace ViaVista.Interfaces.Repositories
{
    public interface IUserRepository
    {
        Users AddUser(Users user);
        void SaveChanges();

        Users GetUserByEmail(string email);

    }
}
