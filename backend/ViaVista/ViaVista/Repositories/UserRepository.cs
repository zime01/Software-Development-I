using ViaVista.Data;
using ViaVista.Data.Models;
using ViaVista.Interfaces.Repositories;

namespace ViaVista.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;

        public UserRepository(AppDbContext context)
        {
            _context = context;
        }

        public Users AddUser(Users user)
        {
            _context.Users.Add(user);
            return user;
        }


        public Users GetUserByEmail(string email)
        {
            return _context.Users.FirstOrDefault(u => u.Email == email);
        }
        public void SaveChanges()
        {
            _context.SaveChanges();
        }
    }
}
