using System.ComponentModel.DataAnnotations;

namespace ViaVista.Data.DTOs
{
    public class RoomCreateUpdateDTO
    {
        public int? RoomID { get; set; }
        [Required]
        public int HotelID { get; set; }
        [Required]
        public int RoomNumber { get; set; }
        [Required]
        public string RoomType { get; set; } = string.Empty;
        public string Description { get; set; }
        [Range(1, 20)]
        public int Capacity { get; set; }
        [Range(1, double.MaxValue, ErrorMessage = "Price must be greater than 0")]
        public double PricePerNight { get; set; }
        [DataType(DataType.Date)]
        public DateTime? AvailableFrom { get; set; }
        [DataType(DataType.Date)]
        public DateTime? AvailableTo { get; set; }
        public int Metres { get; set; }
        public bool AC { get; set; }
        public bool Bathroom { get; set; }
        public bool TV { get; set; }
        public bool Minibar { get; set; }
        public bool Desk { get; set; }
        public bool Sofa { get; set; }
        public bool Heating { get; set; }
        public bool Telephone { get; set; }
    }
}
