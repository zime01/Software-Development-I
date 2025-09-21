namespace ViaVista.Data.DTOs
{
    public class ReviewDTO
    {
        public int? ReviewID { get; set; }
        public int UserID { get; set; }
        public string? FirstName { get; set; }
        public int HotelID { get; set; }
        public double Rating { get; set; }
        public string Comment { get; set; }
        public DateTime? ReviewDate { get; set; }
    }
}
