using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Invoice")]
    public class Invoice
    {
        [Key]
        public int InvoiceID { get; set; }
        [ForeignKey(nameof(Payment))]
        public int PaymentID { get; set; }
        public virtual Payments Payment { get; set; }
        public string InvoiceDescription { get; set; }
        public double Price { get; set; }
    }
}
