using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("HotelReservations")]
    public class HotelReservations
    {
        [Key]
        public int ReservationID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public virtual Users User { get; set; }
        [ForeignKey(nameof(Room))]
        public int RoomID { get; set; }
        public virtual HotelRooms Room { get; set; }
        public DateTime CheckInDate { get; set; }
        public DateTime CheckOutDate { get; set; }
        public string Status { get; set; }
        public double TotalPrice { get; set; }
    }
}
