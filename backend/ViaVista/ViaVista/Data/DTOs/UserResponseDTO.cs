using System.ComponentModel.DataAnnotations;

namespace ViaVista.Data.DTOs
{
    public class UserResponseDTO
    {
        public int UserID { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string Address { get; set; }
        public DateTime BirthDate { get; set; }
        public DateTime RegistrationDate { get; set; }

        public string ProfilePictureUrl { get; set; }
    }
}