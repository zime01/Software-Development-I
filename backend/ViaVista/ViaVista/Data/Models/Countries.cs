using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Countries")]
    public class Countries
    {
        [Key]
        public int CountryID { get; set; }
        public string Name { get; set; }
    }
}
