using Microsoft.EntityFrameworkCore;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class RoomsService
    {
        private readonly AppDbContext _context;

        public RoomsService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<HotelRoomDTO>> GetAllRooms()
        {
            return await _context.HotelRooms
                .Include(r => r.Hotel)
                .ThenInclude(h => h.City)
                .Select(r => new HotelRoomDTO
                {
                    RoomID = r.RoomID,
                    HotelName = r.Hotel.Name,
                    CityName = r.Hotel.City.Name,
                    Description = r.Description,
                    RoomNumber = r.RoomNumber,
                    RoomType = r.RoomType,
                    Capacity = r.Capacity,
                    PricePerNight = r.PricePerNight,
                    AvailableFrom = r.AvailableFrom,
                    AvailableTo = r.AvailableTo,
                    RoomImages = r.RoomImages,
                    Metres = r.Metres,
                    AC = r.AC,
                    Bathroom = r.Bathroom,
                    TV = r.TV,
                    Minibar = r.Minibar,
                    Desk = r.Desk,
                    Sofa = r.Sofa,
                    Heating = r.Heating,
                    Telephone = r.Telephone
                })
                .ToListAsync();
        }

        public async Task<HotelRoomDTO?> GetRoomById(int id)
        {
            return await _context.HotelRooms
                .Include(r => r.Hotel)
                .ThenInclude(h => h.City)
                .Where(r => r.RoomID == id)
                .Select(r => new HotelRoomDTO
                {
                    RoomID = r.RoomID,
                    HotelName = r.Hotel.Name,
                    CityName = r.Hotel.City.Name,
                    Description = r.Description,
                    RoomNumber = r.RoomNumber,
                    RoomType = r.RoomType,
                    Capacity = r.Capacity,
                    PricePerNight = r.PricePerNight,
                    AvailableFrom = r.AvailableFrom,
                    AvailableTo = r.AvailableTo,
                    RoomImages = r.RoomImages,
                    Metres = r.Metres,
                    AC = r.AC,
                    Bathroom = r.Bathroom,
                    TV = r.TV,
                    Minibar = r.Minibar,
                    Desk = r.Desk,
                    Sofa = r.Sofa,
                    Heating = r.Heating,
                    Telephone = r.Telephone
                })
                .FirstOrDefaultAsync();
        }

        public async Task<bool> AddRoom(RoomCreateUpdateDTO dto)
        {
            var hotel = await _context.Hotels.FindAsync(dto.HotelID);
            if (hotel == null) return false;

            var room = new HotelRooms
            {
                HotelID = dto.HotelID,
                RoomNumber = dto.RoomNumber,
                RoomType = dto.RoomType,
                Capacity = dto.Capacity,
                PricePerNight = dto.PricePerNight,
                AvailableFrom = dto.AvailableFrom,
                AvailableTo = dto.AvailableTo,
                Description = dto.Description,
                Metres = dto.Metres,
                AC = dto.AC,
                Bathroom = dto.Bathroom,
                TV = dto.TV,
                Minibar = dto.Minibar,
                Desk = dto.Desk,
                Sofa = dto.Sofa,
                Heating = dto.Heating,
                Telephone = dto.Telephone
            };

            _context.HotelRooms.Add(room);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UpdateRoom(int id, RoomCreateUpdateDTO dto)
        {
            var room = await _context.HotelRooms.FindAsync(id);
            if (room == null) return false;

            room.HotelID = dto.HotelID;
            room.RoomNumber = dto.RoomNumber;
            room.RoomType = dto.RoomType;
            room.Capacity = dto.Capacity;
            room.PricePerNight = dto.PricePerNight;
            room.AvailableFrom = dto.AvailableFrom;
            room.AvailableTo = dto.AvailableTo;
            room.Metres = dto.Metres;
            room.AC = dto.AC;
            room.Bathroom = dto.Bathroom;
            room.TV = dto.TV;
            room.Minibar = dto.Minibar;
            room.Desk = dto.Desk;
            room.Sofa = dto.Sofa;
            room.Heating = dto.Heating;
            room.Telephone = dto.Telephone;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteRoom(int id)
        {
            var room = await _context.HotelRooms.FindAsync(id);
            if (room == null) return false;

            _context.HotelRooms.Remove(room);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<HotelRoomDTO>> GetFilteredRooms(HotelSearchDTO dto)
        {
            var query = _context.HotelRooms
                .Include(r => r.Hotel)
                    .ThenInclude(h => h.City)
                .AsQueryable();

            // Filter po hotelu
            if (dto.HotelID.HasValue)
            {
                query = query.Where(r => r.HotelID == dto.HotelID.Value);
            }

            // Filter po gradu
            if (!string.IsNullOrEmpty(dto.CityName))
            {
                query = query.Where(r => r.Hotel.City.Name == dto.CityName);
            }

            // Filter po kapacitetu
            if (dto.Capacity > 0)
            {
                query = query.Where(r => r.Capacity >= dto.Capacity);
            }

            // Filter po dostupnosti (checkIn/checkOut)
            if (dto.DateFrom.HasValue && dto.DateTo.HasValue)
            {
                query = query.Where(r =>
                    (r.AvailableFrom == null || r.AvailableFrom <= dto.DateFrom) &&
                    (r.AvailableTo == null || r.AvailableTo >= dto.DateTo) &&
                    !r.HotelReservations.Any(res =>
                        (dto.DateFrom < res.CheckOutDate && dto.DateTo > res.CheckInDate)
                        && res.Status == "Confirmed")
                );
            }

            return await query.Select(r => new HotelRoomDTO
            {
                RoomID = r.RoomID,
                HotelName = r.Hotel.Name,
                CityName = r.Hotel.City.Name,
                Description = r.Description,
                RoomNumber = r.RoomNumber,
                RoomType = r.RoomType,
                Capacity = r.Capacity,
                PricePerNight = r.PricePerNight,
                AvailableFrom = r.AvailableFrom,
                AvailableTo = r.AvailableTo,
                RoomImages = r.RoomImages,
                Metres = r.Metres,
                AC = r.AC,
                Bathroom = r.Bathroom,
                TV = r.TV,
                Minibar = r.Minibar,
                Desk = r.Desk,
                Sofa = r.Sofa,
                Heating = r.Heating,
                Telephone = r.Telephone
            }).ToListAsync();
        }

    }
}
