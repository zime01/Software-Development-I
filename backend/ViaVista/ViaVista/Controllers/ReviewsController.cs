using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ViaVista.Data.DTOs;
using ViaVista.Services;

namespace ViaVista.Controllers
{
    [Route("api/[controller][action]")]
    [ApiController]
    public class ReviewsController : ControllerBase
    {
        private readonly ReviewsService _reviewService;

        public ReviewsController(ReviewsService reviewService)
        {
            _reviewService = reviewService;
        }

        [HttpGet]
        public async Task<IActionResult> GetReviewsByHotel(int hotelId)
        {
            var reviews = await _reviewService.GetReviewsByHotel(hotelId);
            return Ok(reviews);
        }

        [HttpGet]
        public async Task<IActionResult> GetReviewById(int id)
        {
            var review = await _reviewService.GetReviewById(id);
            if (review == null) return NotFound();

            return Ok(review);
        }

        [HttpPost]
        public async Task<IActionResult> CreateReview([FromBody] ReviewDTO reviewDTO)
        {
            if (reviewDTO.Rating < 0 || reviewDTO.Rating > 10)
                return BadRequest("Rating must be between 0 and 10");

            if (!ModelState.IsValid) return BadRequest(ModelState);

            var createdReview = await _reviewService.CreateReview(reviewDTO);

            return CreatedAtAction(nameof(GetReviewById), new { id = createdReview.ReviewID }, createdReview);
        }

        [HttpPut]
        public async Task<IActionResult> UpdateReview(int id, ReviewDTO reviewDTO)
        {
            if(id != reviewDTO.ReviewID) return BadRequest();

            var updatedReview = await _reviewService.UpdateReview(id, reviewDTO);
            if(updatedReview == null) return NotFound();

            return NoContent();
        }

        [HttpDelete]
        public async Task<IActionResult> DeleteReview(int id)
        {
            var succes = await _reviewService.DeleteReview(id);
            if(!succes) return NotFound();

            return NoContent() ;
        }
    }
}
