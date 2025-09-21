using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Reviews")]
    public class Reviews
    {
        [Key]
        public int ReviewID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public virtual Users User { get; set; }
        [ForeignKey(nameof(Hotel))]
        public int HotelID { get; set; }
        public virtual Hotels Hotel { get; set; }
        public double Rating { get; set; }
        public string Comment { get; set; }
        public DateTime ReviewDate { get; set; }
    }
}
