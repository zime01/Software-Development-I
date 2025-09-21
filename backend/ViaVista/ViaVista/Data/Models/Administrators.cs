using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Administrators")]
    public class Administrators
    {
        [Key]
        public int AdminID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public virtual Users User { get; set; }
        public DateTime AddingTime { get; set; }
        public bool Active { get; set; }
    }
}
