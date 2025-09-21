using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;
using ViaVista.Services;

namespace ViaVista.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RoomsController : ControllerBase
    {
        private readonly RoomsService _roomsService;

        public RoomsController(RoomsService roomsService)
        {
            _roomsService = roomsService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<HotelRoomDTO>>> GetAll()
        {
            var rooms = await _roomsService.GetAllRooms();
            return Ok(rooms);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<HotelRoomDTO>> GetById(int id)
        {
            var room = await _roomsService.GetRoomById(id);
            if (room == null) return NotFound($"Room with ID {id} not found");
            return Ok(room);
        }

        [HttpPost]
        public async Task<IActionResult> Add([FromBody] RoomCreateUpdateDTO room)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var added = await _roomsService.AddRoom(room);
            if (!added) return BadRequest("Failed to add room");

            return Ok("Room added successfully");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] RoomCreateUpdateDTO updatedRoom)
        {
            var success = await _roomsService.UpdateRoom(id, updatedRoom);
            if (!success) return NotFound($"Room with ID {id} not found");

            return Ok("Room updated successfully");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _roomsService.DeleteRoom(id);
            if (!success) return NotFound($"Room with ID {id} not found");

            return Ok("Room deleted successfully");
        }
        [HttpGet("filter")]
        public async Task<ActionResult<IEnumerable<HotelRoomDTO>>> GetFiltered([FromQuery] HotelSearchDTO dto)
        {
            if (!dto.HotelID.HasValue && string.IsNullOrEmpty(dto.CityName))
            {
                return BadRequest("Either HotelID or CityName must be provided");
            }

            var rooms = await _roomsService.GetFilteredRooms(dto);

            if (rooms == null || rooms.Count == 0)
                return NotFound("No rooms found with given filters");

            return Ok(rooms);
        }
    }
}
