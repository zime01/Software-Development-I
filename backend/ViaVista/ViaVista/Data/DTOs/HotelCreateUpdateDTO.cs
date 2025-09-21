namespace ViaVista.Data.DTOs
{
    public class HotelCreateUpdateDTO
    {

        public string Name { get; set; }
        public string Address { get; set; }
        public int Stars { get; set; }

        public List<string>? Images { get; set; } = new List<string>();
        public string? Description { get; set; }

        public int CityID { get; set; }

        public string ContactPhone { get; set; }
        public string Email { get; set; }
    }
}
