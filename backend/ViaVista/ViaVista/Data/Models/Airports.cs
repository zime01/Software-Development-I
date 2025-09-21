using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Airports")]
    public class Airports
    {
        [Key]
        public int AirportID { get; set; }
        public string Name { get; set; }
        [ForeignKey(nameof(City))]
        public int CityID { get; set; }
        public virtual Cities City { get; set; }
        public string Code { get; set; }
        public string Address { get; set; }
    }
}
