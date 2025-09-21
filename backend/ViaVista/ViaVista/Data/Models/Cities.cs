using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Cities")]
    public class Cities
    {

        [Key]
        public int CityID { get; set; }
        public string Name { get; set; }
        [ForeignKey(nameof(Country))]
        public int CountryID { get; set; }
        public virtual Countries? Country { get; set; }
    }
}
