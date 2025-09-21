using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Hotels")]
    public class Hotels
    {
        [Key]
        public int HotelID { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string Address { get; set; }
        [ForeignKey(nameof(City))]
        public int CityID { get; set; }
        public virtual Cities City { get; set; }
        public int Stars { get; set; }
        public string ContactPhone { get; set; }
        public string Email { get; set; }
        public List<string>? Images { get; set; } = new List<string>();
        public virtual List<HotelRooms> HotelRooms { get; set; } = new List<HotelRooms>();
        public bool? Pool { get; set; }
        public bool? Shuttle { get; set; }
        public bool? Spa { get; set; }
        public bool? DisabledGuests { get; set; }
        public bool? RoomService { get; set; }
        public bool? Wifi { get; set; }
        public bool? Restaurant { get; set; }
        public bool? Parking { get; set; }
        public bool? Bar { get; set; }
    }
}
