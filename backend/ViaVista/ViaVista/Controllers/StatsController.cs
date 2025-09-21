using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViaVista.Data;

namespace ViaVista.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class StatsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StatsController(AppDbContext context)
        {
            _context = context;
        }

        //Rezervacije po mjesecima (za tekuću godinu)
        [HttpGet("{year}")]
        public async Task<IActionResult> GetReservationsPerMonth(int year)
        {
            var data = await _context.HotelReservations
                .Where(r => r.CheckInDate.Year == year)
                .GroupBy(r => r.CheckInDate.Month)
                .Select(g => new { month = g.Key, count = g.Count() })
                .ToListAsync();

            return Ok(data);
        }

        //Prihod po mjesecu (sum(PricePerNight * nights))
        [HttpGet("{year}")]
        public async Task<IActionResult> GetRevenuePerMonth(int year)
        {
            var data = await _context.HotelReservations
                .Where(r => r.CheckInDate.Year == year)
                .Select(r => new
                {
                    Month = r.CheckInDate.Month,
                    Revenue = r.TotalPrice 
                })
                .GroupBy(x => x.Month)
                .Select(g => new { month = g.Key, revenue = g.Sum(x => x.Revenue) })
                .ToListAsync();

            return Ok(data);
        }

        //Top 5 hotela po broju rezervacija
        [HttpGet]
        public async Task<IActionResult> GetTopHotels()
        {
            var data = await _context.HotelReservations
                .Include(r => r.Room)
                .ThenInclude(room => room.Hotel) 
                .GroupBy(r => r.Room.Hotel.Name)
                .Select(g => new { hotel = g.Key, count = g.Count() })
                .OrderByDescending(x => x.count)
                .Take(5)
                .ToListAsync();

            return Ok(data);
        }

        // Distribucija zvjezdica hotela
        [HttpGet]
        public async Task<IActionResult> GetStarsDistribution()
        {
            var data = await _context.Hotels
                .GroupBy(h => h.Stars)
                .Select(g => new { stars = g.Key, count = g.Count() })
                .OrderBy(x => x.stars)
                .ToListAsync();

            return Ok(data);
        }
    
}
}
