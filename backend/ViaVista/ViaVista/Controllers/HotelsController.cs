using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;
using ViaVista.Services;

namespace ViaVista.Controllers
{
    [Route("api/[controller][action]")]
    [ApiController]
    public class HotelsController : ControllerBase
    {
        private readonly HotelsService _hotelsService;
        private readonly AppDbContext _context;

        public HotelsController(HotelsService hotelsService, AppDbContext context)
        {
            _hotelsService = hotelsService;
            _context = context;
        }
        [HttpGet]
        public async Task<ActionResult<PagedResult<HotelDTO>>> GetAll([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 5)
        {
            var hotels = await _hotelsService.GetAllHotels(pageNumber, pageSize);

            if (hotels.Items == null || hotels.Items.Count == 0)
            {
                return NotFound("No hotel available");
            }

            return Ok(hotels);
        }
        [HttpGet("{id}")]
        public async Task<ActionResult<HotelDTO>> GetById(int id)
        {
            var hotel = await _hotelsService.GetHotelById(id);
            
            if(hotel == null) {
                return NotFound($"Hotel with ID{id} not found.");
                
                }

            return Ok(hotel);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateHotel(int id, [FromBody] HotelDTO dto)
        {
            var updated = await _hotelsService.UpdateHotelWithRooms(id, dto);
            if (!updated) return NotFound("Hotel not found");

            return Ok("Hotel updated successfully");
        }

        [HttpGet]
        public async Task<ActionResult<PagedResult<HotelDTO>>> GetFilteredHotels([FromQuery] HotelSearchDTO hotelSearchDTO)
        {
            if (string.IsNullOrEmpty(hotelSearchDTO.CityName))
            {
                return BadRequest("City name is required");
            }

            if (!hotelSearchDTO.DateFrom.HasValue || !hotelSearchDTO.DateTo.HasValue)
            {
                return BadRequest("Start and end dates are required");
            }

            if (hotelSearchDTO.Capacity < 1)
            {
                return BadRequest("Capacity must be at least 1");
            }

            var hotels = await _hotelsService.GetFilteredHotels(hotelSearchDTO);
            return Ok(hotels);
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<HotelRoomDTO>>> GetFilteredRooms([FromQuery] HotelSearchDTO hotelSearchDTO){
            
            var rooms = await _hotelsService.GetFilteredRooms(hotelSearchDTO);

            if(rooms == null || rooms.Count == 0)
            {
                return NotFound("No rooms found with specified filters");
            }

            return Ok(rooms);
        }

        [HttpPost]
        public async Task<IActionResult> CreateReservation([FromBody] HotelReservationDTO hotelReservationDTO)
        {
            var result = await _hotelsService.CreateReservation(hotelReservationDTO);
            //if(result.message.StartsWith("Reservation created"))
            //{
            //    return Ok(result);
            //}

            //return BadRequest(result);

            if(result is OkObjectResult okResult)
            {
                return Ok(okResult.Value);
            }else if(result is BadRequestObjectResult badRequestObjectResult)
            {
                return BadRequest(badRequestObjectResult.Value);
            }

            return StatusCode(500, new { error = "An unexpected error occured" });
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromBody] HotelDTO hotelDTO )
        {
            if(!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            
            var isAdded = await _hotelsService.AddHotel(hotelDTO);

            if(!isAdded)
            {
                return BadRequest("Failed to add hotel");
            }

            return CreatedAtAction(nameof(GetById), new { id = hotelDTO.HotelID }, hotelDTO);
        }

        [HttpPut("{id}/images")]
        public async Task<IActionResult> UpdateImages(int id, [FromBody] List<string> imagesUrls)
        {
            if(imagesUrls == null || imagesUrls.Count == 0)
            {
                return BadRequest("Image URLs cannot be null or empty");
            }

            var isUpdated = await _hotelsService.UpdateHotelImages(id,imagesUrls);

            if (!isUpdated)
            {
                return NotFound($"Hotel with ID {id} not found");
            }

            return Ok("Images updated succesfully");
        }

        [HttpGet]
        public async Task<IActionResult> GetAllHotels()
        {
            var hotels = await _hotelsService.GetAllAsync();
            return Ok(hotels);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetByID(int id)
        {
            var hotel = await _hotelsService.GetByIdAsync(id);
            if (hotel == null)
                return NotFound();
            return Ok(hotel);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] HotelCreateUpdateDTO dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var hotel = new Hotels
            {
                Name = dto.Name,
                Address = dto.Address,
                Stars = dto.Stars,
                Description = dto.Description,
                CityID = dto.CityID,
                ContactPhone = dto.ContactPhone,
                Email = dto.Email,
                Images = dto.Images,
            };

            

            _context.Hotels.Add(hotel);
            await _context.SaveChangesAsync();

            return Ok(hotel);
        }
        

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] HotelCreateUpdateDTO dto)
        {
            var hotel = await _context.Hotels.FirstOrDefaultAsync(h => h.HotelID == id);

            if (hotel == null)
                return NotFound();

            hotel.Name = dto.Name;
            hotel.Address = dto.Address;
            hotel.Stars = dto.Stars;
            hotel.Description = dto.Description;
            hotel.CityID = dto.CityID;
            hotel.ContactPhone = dto.ContactPhone;
            hotel.Email = dto.Email;

            hotel.Images = dto.Images;

            await _context.SaveChangesAsync();

            return Ok(hotel);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _hotelsService.DeleteAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }

        [HttpGet("GetHotelsStats")]
        public async Task<IActionResult> GetHotelsStats()
        {
            var totalHotels = await _context.Hotels.CountAsync();
            var hotelsByCity = await _context.Hotels
                .GroupBy(h => h.City.Name)
                .Select(g => new { city = g.Key, count = g.Count() })
                .ToListAsync();

            var totalReservations = await _context.HotelReservations.CountAsync();

            return Ok(new
            {
                totalHotels,
                totalReservations,
                hotelsByCity
            });
        }

    }
}
