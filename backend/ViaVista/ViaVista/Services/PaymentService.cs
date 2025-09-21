using Stripe;
using ViaVista.Data;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class PaymentService(AppDbContext _dbContext)
    {

        public async Task<PaymentIntent> CreatePaymentIntent(double totalPrice, int userId)
        {
            if (totalPrice <= 0)
                throw new ArgumentException("Total price must be greater than zero");

            var user = await _dbContext.Users.FindAsync(userId);
            if (user == null)
                throw new Exception("User not found");

            if (string.IsNullOrEmpty(user.StripeCustomerId))
            {
                var customerService = new CustomerService();
                var customer = await customerService.CreateAsync(new CustomerCreateOptions
                {
                    Name = $"{user.FirstName} {user.LastName}",
                    Email = user.Email
                });
                user.StripeCustomerId = customer.Id;
                await _dbContext.SaveChangesAsync();
            }

            var options = new PaymentIntentCreateOptions
            {
                Amount = (long)(totalPrice * 100),
                Currency = "usd",
                PaymentMethodTypes = new List<string> { "card" },
                Customer = user.StripeCustomerId,
                Metadata = new Dictionary<string, string>
                {
                    { "UserId", userId.ToString() }
                }
            };

            var service = new PaymentIntentService();
            var paymentIntent = await service.CreateAsync(options);

            var payment = new Payments
            {
                UserID = userId,
                TotalPrice = totalPrice,
                PaymentDate = DateTime.UtcNow,
                PaymentMethod = "Stripe",
                Status = "Pending",
                StripePaymentIntentId = paymentIntent.Id
            };

            _dbContext.Payments.Add(payment);
            await _dbContext.SaveChangesAsync();

            return paymentIntent;
        }

        public async Task UpdatePaymentStatus(string paymentIntentId, string status)
        {
            var payment = _dbContext.Payments.FirstOrDefault(p=>p.StripePaymentIntentId == paymentIntentId);
            if (payment !=  null)
            {
                payment.Status = status;
                await _dbContext.SaveChangesAsync();
            }
        }
    }
}
