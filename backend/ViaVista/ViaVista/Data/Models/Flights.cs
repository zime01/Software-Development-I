using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Flights")]
    public class Flights
    {
        [Key]
        public int FlightID { get; set; }
        public string FlightNumber { get; set; }
        [ForeignKey(nameof(DepAirport))]
        public int DepartureAirportID { get; set; }
        public virtual Airports DepAirport { get; set; }
        [ForeignKey(nameof(ArrAirport))]
        public int ArrivalAirportID { get; set; }
        public virtual Airports ArrAirport { get; set; }
        public DateTime DepartureTime { get; set; }
        public DateTime ArrivalTime { get; set; }
        public double Price { get; set; }
        public string FlightCompany { get; set; }
    }
}
