using ViaVista.Data.Models;

namespace ViaVista.Data.DTOs
{
    public class HotelDTO
    {
        public int HotelID { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string Address { get; set; }
        public string CityName { get; set; }
        public int Stars { get; set; }
        public string ContactPhone { get; set; }
        public string Email { get; set; }
        public List<string>? Images { get; set; } = new List<string>();
        public virtual List<HotelRoomDTO> HotelRooms { get; set; } = new List<HotelRoomDTO>();
        
        public double? AverageRoomsPrice { get; set; }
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
