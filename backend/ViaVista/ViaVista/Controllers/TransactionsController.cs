using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using Stripe;
using ViaVista.Services;

namespace ViaVista.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class TransactionsController : ControllerBase
    {
        private readonly TransactionsService _transactionsService;

        private readonly IConfiguration _configuration;
        private readonly ILogger<TransactionsController> _logger;

        public TransactionsController(
            TransactionsService transactionsService,
            IConfiguration configuration,
            ILogger<TransactionsController> logger)
        {
            _transactionsService = transactionsService;
            _configuration = configuration;
            _logger = logger;
        }

        [HttpPost]
        public async Task<IActionResult> SyncStripeTransactions()
        {
            try
            {
                await _transactionsService.SyncStripeTransactions();
                return Ok("Stripe transactions synchronized successfully");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "SyncStripeTransactions failed");
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }

        [HttpPost]
        [Consumes("application/json")]
        public async Task<IActionResult> Webhook()
        {
            var json = await new StreamReader(HttpContext.Request.Body).ReadToEndAsync();
            var stripeSig = Request.Headers["Stripe-Signature"].FirstOrDefault();
            var webhookSecret = _configuration["Stripe:WebhookSecret"];

            Event stripeEvent = null;

            try
            {
                if (!string.IsNullOrEmpty(webhookSecret))
                {
                    
                    stripeEvent = EventUtility.ConstructEvent(json, stripeSig, webhookSecret);
                }
                else
                {
                    stripeEvent = JsonConvert.DeserializeObject<Event>(json);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to construct/verify Stripe event");
                return BadRequest();
            }

            _logger.LogInformation("Received Stripe event: {Type}", stripeEvent.Type);

            if (stripeEvent.Type == "payment_intent.succeeded")
            {
                try
                {
                    var j = JObject.Parse(json);
                    var dataObj = j["data"]?["object"];
                    if (dataObj != null)
                    {
                        var pi = dataObj.ToObject<PaymentIntent>();
                        if (pi != null)
                        {
                            await _transactionsService.HandlePaymentIntentSucceeded(pi);
                        }
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Failed to parse PaymentIntent from webhook JSON");
                }
            }

            return Ok();
        }

          

        [HttpGet]
        public async Task<IActionResult> GetAllTransactions()
        {
            var transactions = await _transactionsService.GetAllTransactions();
            if (transactions == null || !transactions.Any())
                return NotFound("No transactions found");

            return Ok(transactions);
        }
    }
}
