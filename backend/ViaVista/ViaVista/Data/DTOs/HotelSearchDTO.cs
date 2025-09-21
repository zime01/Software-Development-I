namespace ViaVista.Data.DTOs
{
    public class HotelSearchDTO
    {
        public string CityName { get; set; }
        public int? Capacity { get; set; }
        public DateTime? DateFrom { get; set; }
        public DateTime? DateTo { get; set; }
        public int? HotelID { get; set; }
        // New for pagination
        public int PageNumber { get; set; } = 1;   // default prva strana
        public int PageSize { get; set; } = 5;
    }
}
