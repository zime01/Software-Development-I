using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ViaVista.Data.Models
{
    [Table("Transactions")]
    public class Transactions
    {
        [Key]
        public int TransactionID { get; set; }
        [ForeignKey(nameof(Payment))]
        public int PaymentID { get; set; }
        public virtual Payments Payment { get; set; }
        public string TransactionType { get; set; }
        public DateTime TransactionDate { get; set; }
        public string Status { get; set; }
        public double TotalPrice { get; set; }
        public string Description { get; set; }
    }
}
