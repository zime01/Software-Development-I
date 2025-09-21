using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("FlightReservations")]
    public class FlightReservations
    {
        [Key]
        public int ReservationID { get; set; }

        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public virtual Users User { get; set; }
        [ForeignKey(nameof(Flight))]
        public int FlightID { get; set; }
        public virtual Flights Flight { get; set; }
        public string SeatNumber { get; set; }
        public string Status { get; set; }
        public double TotalPrice { get; set; }
    }
}
