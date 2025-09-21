namespace ViaVista.Data.DTOs
{
    public class HotelRoomDTO
    {
        public int RoomID { get; set; }
        public string HotelName { get; set; }
        public string Description { get; set; }
        public int RoomNumber { get; set; }
        public string CityName { get; set; }
        public string RoomType { get; set; }
        public int Capacity { get; set; }
        public double PricePerNight { get; set; }
        public DateTime? AvailableFrom { get; set; }
        public DateTime? AvailableTo { get; set; }
        public List<string>? RoomImages { get; set; }
        public int? Metres { get; set; }
        public bool? AC { get; set; }
        public bool? Bathroom { get; set; }
        public bool? TV { get; set; }
        public bool? Minibar { get; set; }
        public bool? Desk { get; set; }
        public bool? Sofa { get; set; }
        public bool? Heating { get; set; }
        public bool? Telephone { get; set; }
    }
}
