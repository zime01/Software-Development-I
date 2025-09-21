using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Payments")]
    public class Payments
    {
        [Key]
        public int PaymentID { get; set; }
        [ForeignKey(nameof(User))]
        public int UserID { get; set; }
        public virtual Users User { get; set; }
        public double TotalPrice { get; set; }
        public DateTime PaymentDate { get; set; }
        public string PaymentMethod { get; set; }
        public string Status { get; set; }
        public string StripePaymentIntentId { get; set; }
    }
}
