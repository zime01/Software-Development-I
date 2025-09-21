namespace ViaVista.Data.DTOs
{
    public class TransactionDTO
    {
        public int TransactionID { get; set; }
        public string TransactionType { get; set; }
        public DateTime TransactionDate { get; set; }
        public string Status { get; set; }
        public double TotalPrice { get; set; }
        public string Description { get; set; }
        public string PaymentMethod { get; set; }
        public string StripePaymentIntentId { get; set; }
        public string User { get; set; }
    }
}
