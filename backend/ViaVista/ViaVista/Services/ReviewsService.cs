using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class ReviewsService(AppDbContext _dbContext) 
    {
        public async Task<List<ReviewDTO>> GetReviewsByHotel(int hotelId)
        {
            return await _dbContext.Reviews
                .Where(r => r.HotelID == hotelId)
                .Select(r => new ReviewDTO
                {
                    ReviewID = r.ReviewID,
                    UserID = r.UserID,
                    FirstName = r.User.FirstName,
                    HotelID = r.HotelID,
                    Rating = r.Rating,
                    Comment = r.Comment,
                    ReviewDate = r.ReviewDate
                }).ToListAsync();
        }

        public async Task<ReviewDTO> GetReviewById(int reviewId)
        {
            var review = await _dbContext.Reviews.FindAsync(reviewId);
            if (review == null) return null;

            return new ReviewDTO
            {
                ReviewID = review.ReviewID,
                UserID = review.UserID,
                HotelID = review.HotelID,
                Rating = review.Rating,
                Comment = review.Comment,
                ReviewDate = review.ReviewDate
            };
        }

        public async Task<ReviewDTO> CreateReview(ReviewDTO reviewDTO)
        {
            var review = new Reviews
            {
                UserID = reviewDTO.UserID,
                HotelID = reviewDTO.HotelID,
                Rating = reviewDTO.Rating,
                Comment = reviewDTO.Comment,
                ReviewDate = DateTime.Now
            };

            _dbContext.Reviews.Add(review);
            await _dbContext.SaveChangesAsync();

            reviewDTO.ReviewID = review.ReviewID;
            reviewDTO.ReviewDate = reviewDTO.ReviewDate;

            return reviewDTO;
        }

        public async Task<ReviewDTO> UpdateReview(int reviewID, ReviewDTO reviewDTO)
        {
            var review = await _dbContext.Reviews.FindAsync(reviewID);
            if (review == null) return null;

            review.Rating = reviewDTO.Rating;
            review.Comment = reviewDTO.Comment;

            
            await _dbContext.SaveChangesAsync();

            return reviewDTO;
        }

        public async Task<bool> DeleteReview(int reviewId)
        {
            var review = await _dbContext.Reviews.FindAsync(reviewId);
            if (review == null) return false; 

            _dbContext.Reviews.Remove(review);
            await _dbContext.SaveChangesAsync();

            return true;
        }
    }
}
