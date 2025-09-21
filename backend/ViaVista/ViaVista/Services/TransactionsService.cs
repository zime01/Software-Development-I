using Microsoft.EntityFrameworkCore;
using Stripe;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class TransactionsService
    {
        private readonly AppDbContext _dbContext;

        private readonly ILogger<TransactionsService> _logger;

        public TransactionsService(AppDbContext dbContext, ILogger<TransactionsService> logger)
        {
            _dbContext = dbContext;
            _logger = logger;
        }

        public async Task SyncStripeTransactions()
        {
            var paymentIntentService = new PaymentIntentService();
            var listOptions = new PaymentIntentListOptions { Limit = 1000 };
            var paymentIntents = paymentIntentService.List(listOptions);

            foreach (var intent in paymentIntents)
            {
                try
                {
                    await ProcessPaymentIntent(intent);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error processing payment intent {IntentId}", intent?.Id);
                }
            }

            await _dbContext.SaveChangesAsync();
        }

        public async Task HandlePaymentIntentSucceeded(PaymentIntent intent)
        {
            await ProcessPaymentIntent(intent);
            await _dbContext.SaveChangesAsync();
        }

        private async Task ProcessPaymentIntent(PaymentIntent intent)
        {
            if (intent == null || string.IsNullOrEmpty(intent.Id))
                return;

            var payment = await _dbContext.Payments
                .FirstOrDefaultAsync(p => p.StripePaymentIntentId == intent.Id);

            if (payment != null)
            {
                var hasTrans = await _dbContext.Transactions.AnyAsync(t => t.PaymentID == payment.PaymentID);
                if (hasTrans)
                {
                    _logger.LogInformation("Skipping intent {Id} because transaction already exists", intent.Id);
                    return;
                }
            }

            int? mappedUserId = null;

            if (!string.IsNullOrEmpty(intent.CustomerId))
            {
                var userByCustomer = await _dbContext.Users
                    .FirstOrDefaultAsync(u => u.StripeCustomerId == intent.CustomerId);
                if (userByCustomer != null) mappedUserId = userByCustomer.UserID;
            }

            if (!mappedUserId.HasValue && intent.Metadata != null)
            {
                if (intent.Metadata.TryGetValue("UserID", out var metaUserId))
                {
                    if (int.TryParse(metaUserId, out var parsed)) mappedUserId = parsed;
                }
            }

            if (payment == null)
            {
                long amountCents = (intent.AmountReceived > 0 ? intent.AmountReceived : intent.Amount);
                double amount = (double)amountCents / 100.0;

                DateTime paymentDate;
                try
                {
                    paymentDate = intent.Created; 
                }
                catch
                {
                    paymentDate = DateTime.Now;
                }

                payment = new Payments
                {
                    UserID = mappedUserId ?? 1, 
                    TotalPrice = amount,
                    PaymentDate = paymentDate,
                    PaymentMethod = intent.PaymentMethodTypes?.FirstOrDefault() ?? "card",
                    Status = intent.Status,
                    StripePaymentIntentId = intent.Id
                };

                _dbContext.Payments.Add(payment);
                await _dbContext.SaveChangesAsync();
            }
            else
            {
                if ((payment.UserID == 0 || payment.UserID == 1) && mappedUserId.HasValue)
                {
                    payment.UserID = mappedUserId.Value;
                    _dbContext.Payments.Update(payment);
                    await _dbContext.SaveChangesAsync();
                }
            }

            var transaction = new Transactions
            {
                PaymentID = payment.PaymentID,
                TransactionType = "Stripe",
                TransactionDate = intent.Created, 
                Status = intent.Status,
                TotalPrice = (double)(intent.AmountReceived > 0 ? intent.AmountReceived : intent.Amount) / 100.0,
                Description = intent.Description ?? "Stripe payment"
            };

            _dbContext.Transactions.Add(transaction);

            _logger.LogInformation("Added transaction for intent {Id}, paymentId {PaymentId}", intent.Id, payment.PaymentID);
        }

        public async Task<List<TransactionDTO>> GetAllTransactions()
        {
            return await _dbContext.Transactions
                .Include(t => t.Payment)
                .ThenInclude(p => p.User)
                .OrderByDescending(t => t.TransactionDate)
                .Select(t => new TransactionDTO
                {
                    TransactionID = t.TransactionID,
                    TransactionType = t.TransactionType,
                    TransactionDate = t.TransactionDate,
                    Status = t.Status,
                    TotalPrice = t.TotalPrice,
                    Description = t.Description,
                    PaymentMethod = t.Payment.PaymentMethod,
                    StripePaymentIntentId = t.Payment.StripePaymentIntentId,
                    User = t.Payment.User != null
                        ? $"{t.Payment.User.FirstName} {t.Payment.User.LastName}"
                        : "Unknown"
                })
                .ToListAsync();
        }
    }
}
