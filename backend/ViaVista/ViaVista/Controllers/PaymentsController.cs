using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ViaVista.Data.DTOs;
using ViaVista.Services;

namespace ViaVista.Controllers
{
    [Route("api/[controller][action]")]
    [ApiController]
    public class PaymentsController : ControllerBase
    {
        private readonly PaymentService _paymentService;

        public PaymentsController(PaymentService paymentService)
        {
            _paymentService = paymentService;
        }

        [HttpPost("create-intent")]
        public async Task<IActionResult> CreatePaymentIntent([FromBody] PaymentDTO paymentDTO)
        {
            if (paymentDTO.TotalPrice == null || paymentDTO.TotalPrice <= 0)
                return BadRequest("Invalid total price");

            try
            {
                var paymentIntent = await _paymentService.CreatePaymentIntent(paymentDTO.TotalPrice, paymentDTO.UserId);
                return Ok(new { clientSecret = paymentIntent.ClientSecret });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }


    }
}
