using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class HotelsService(AppDbContext _dbContext)
    {
        //private readonly AppDbContext _dbContext;

        //public HotelsService(AppDbContext dbContext)
        //{
        //    _dbContext = dbContext;
        //}

        public async Task<PagedResult<HotelDTO>> GetAllHotels(int pageNumber, int pageSize)
        {
            var query = _dbContext.Hotels
                .Include(h => h.City)
                .Include(h => h.HotelRooms);

            int totalCount = await query.CountAsync();

            int skip = (pageNumber - 1) * pageSize;
            var hotels = await query
                .Skip(skip)
                .Take(pageSize)
                .Select(h => new HotelDTO
                {
                    HotelID = h.HotelID,
                    Name = h.Name,
                    Description = h.Description,
                    Address = h.Address,
                    CityName = h.City.Name,
                    Stars = h.Stars,
                    ContactPhone = h.ContactPhone,
                    Email = h.Email,
                    Images = h.Images,
                    HotelRooms = h.HotelRooms.Select(hr => new HotelRoomDTO
                    {
                        RoomID = hr.RoomID,
                        HotelName = hr.Hotel.Name,
                        Description = hr.Description,
                        CityName = hr.Hotel.City.Name,
                        RoomNumber = hr.RoomNumber,
                        RoomType = hr.RoomType,
                        Capacity = hr.Capacity,
                        PricePerNight = hr.PricePerNight,
                        AvailableFrom = hr.AvailableFrom,
                        AvailableTo = hr.AvailableTo,
                        RoomImages = hr.RoomImages,
                        Metres = hr.Metres,
                        AC = hr.AC,
                        Bathroom = hr.Bathroom,
                        TV = hr.TV,
                        Minibar = hr.Minibar,
                        Desk = hr.Desk,
                        Sofa = hr.Sofa,
                        Heating = hr.Heating,
                        Telephone = hr.Telephone
                    }).ToList(),
                    AverageRoomsPrice = h.HotelRooms.Any() ? h.HotelRooms.Average(hr => hr.PricePerNight) : (double?)null,
                    Pool = h.Pool,
                    Shuttle = h.Shuttle,
                    Spa = h.Spa,
                    DisabledGuests = h.DisabledGuests,
                    RoomService = h.RoomService,
                    Wifi = h.Wifi,
                    Restaurant = h.Restaurant,
                    Parking = h.Parking,
                    Bar = h.Bar,
                })
                .ToListAsync();

            return new PagedResult<HotelDTO>
            {
                Items = hotels,
                TotalCount = totalCount,
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalPages = (int)Math.Ceiling(totalCount / (double)pageSize)
            };
        }

        public async Task<HotelDTO?> GetHotelById(int id)
        {
            var hotel =  await _dbContext.Hotels
                .Where(h => h.HotelID == id)
                .Select(h => new HotelDTO
                {
                    HotelID = h.HotelID,
                    Name = h.Name,
                    Description = h.Description,
                    Address = h.Address,
                    CityName = h.City.Name,
                    Stars = h.Stars,
                    ContactPhone = h.ContactPhone,
                    Email=h.Email,
                    Images = h.Images
                }).SingleOrDefaultAsync();

            return hotel;
        }

        // UPDATE hotel + rooms
        public async Task<bool> UpdateHotelWithRooms(int hotelId, HotelDTO dto)
        {
            var hotel = await _dbContext.Hotels
                .Include(h => h.HotelRooms)
                .FirstOrDefaultAsync(h => h.HotelID == hotelId);

            if (hotel == null) return false;

            // Update hotel fields
            hotel.Name = dto.Name;
            hotel.Description = dto.Description;
            hotel.Address = dto.Address;
            hotel.Stars = dto.Stars;
            hotel.ContactPhone = dto.ContactPhone;
            hotel.Email = dto.Email;
            hotel.Images = dto.Images;
            hotel.Pool = dto.Pool;
            hotel.Shuttle = dto.Shuttle;
            hotel.Spa = dto.Spa;
            hotel.DisabledGuests = dto.DisabledGuests;
            hotel.RoomService = dto.RoomService;
            hotel.Wifi = dto.Wifi;
            hotel.Restaurant = dto.Restaurant;
            hotel.Parking = dto.Parking;
            hotel.Bar = dto.Bar;

            // Update city if exists
            var city = await _dbContext.Cities.FirstOrDefaultAsync(c => c.Name == dto.CityName);
            if (city != null)
            {
                hotel.CityID = city.CityID;
            }

            // Update or add rooms
            foreach (var roomDto in dto.HotelRooms)
            {
                var room = hotel.HotelRooms.FirstOrDefault(r => r.RoomID == roomDto.RoomID);
                if (room != null)
                {
                    // Update existing room
                    room.Description = roomDto.Description;
                    room.RoomNumber = roomDto.RoomNumber;
                    room.RoomType = roomDto.RoomType;
                    room.Capacity = roomDto.Capacity;
                    room.PricePerNight = roomDto.PricePerNight;
                    room.AvailableFrom = roomDto.AvailableFrom;
                    room.AvailableTo = roomDto.AvailableTo;
                    room.RoomImages = roomDto.RoomImages;
                    room.Metres = roomDto.Metres;
                    room.AC = roomDto.AC;
                    room.Bathroom = roomDto.Bathroom;
                    room.TV = roomDto.TV;
                    room.Minibar = roomDto.Minibar;
                    room.Desk = roomDto.Desk;
                    room.Sofa = roomDto.Sofa;
                    room.Heating = roomDto.Heating;
                    room.Telephone = roomDto.Telephone;
                }
                else
                {
                    // Add new room
                    var newRoom = new HotelRooms
                    {
                        HotelID = hotel.HotelID,
                        Description = roomDto.Description,
                        RoomNumber = roomDto.RoomNumber,
                        RoomType = roomDto.RoomType,
                        Capacity = roomDto.Capacity,
                        PricePerNight = roomDto.PricePerNight,
                        AvailableFrom = roomDto.AvailableFrom,
                        AvailableTo = roomDto.AvailableTo,
                        RoomImages = roomDto.RoomImages,
                        Metres = roomDto.Metres,
                        AC = roomDto.AC,
                        Bathroom = roomDto.Bathroom,
                        TV = roomDto.TV,
                        Minibar = roomDto.Minibar,
                        Desk = roomDto.Desk,
                        Sofa = roomDto.Sofa,
                        Heating = roomDto.Heating,
                        Telephone = roomDto.Telephone
                    };
                    hotel.HotelRooms.Add(newRoom);
                }
            }

            await _dbContext.SaveChangesAsync();
            return true;
        }
    
    


        public async Task<PagedResult<HotelDTO>> GetFilteredHotels(HotelSearchDTO hotelSearchDTO)
        {
            var query = _dbContext.Hotels
                .Include(h => h.HotelRooms)
                .ThenInclude(r => r.HotelReservations)
                .AsQueryable();

            if (!string.IsNullOrEmpty(hotelSearchDTO.CityName))
            {
                query = query.Where(h => h.City.Name.Contains(hotelSearchDTO.CityName));
            }

            if (hotelSearchDTO.Capacity.HasValue)
            {
                query = query.Where(h => h.HotelRooms.Any(hr => hr.Capacity >= hotelSearchDTO.Capacity));
            }

            if (hotelSearchDTO.DateFrom.HasValue && hotelSearchDTO.DateTo.HasValue)
            {
                query = query.Where(h => h.HotelRooms.Any(
                    hr => (!hr.AvailableFrom.HasValue || hr.AvailableFrom <= hotelSearchDTO.DateFrom) &&
                          (!hr.AvailableTo.HasValue || hr.AvailableTo >= hotelSearchDTO.DateTo) &&
                          !hr.HotelReservations.Any(res =>
                              res.CheckInDate < hotelSearchDTO.DateTo &&
                              res.CheckOutDate > hotelSearchDTO.DateFrom)
                ));
            }

            int totalCount = await query.CountAsync();

            int skip = (hotelSearchDTO.PageNumber - 1) * hotelSearchDTO.PageSize;
            var hotels = await query
                .Skip(skip)
                .Take(hotelSearchDTO.PageSize)
                .Select(h => new HotelDTO
                {
                    HotelID = h.HotelID,
                    Name = h.Name,
                    Description = h.Description,
                    Address = h.Address,
                    CityName = h.City.Name,
                    Stars = h.Stars,
                    ContactPhone = h.ContactPhone,
                    Email = h.Email,
                    Images = h.Images,
                    HotelRooms = h.HotelRooms.Select(hr => new HotelRoomDTO
                    {
                        RoomID = hr.RoomID,
                        HotelName = hr.Hotel.Name,
                        Description = hr.Description,
                        CityName = hr.Hotel.City.Name,
                        RoomNumber = hr.RoomNumber,
                        RoomType = hr.RoomType,
                        Capacity = hr.Capacity,
                        PricePerNight = hr.PricePerNight,
                        AvailableFrom = hr.AvailableFrom,
                        AvailableTo = hr.AvailableTo,
                        RoomImages = hr.RoomImages,
                        Metres = hr.Metres,
                        AC = hr.AC,
                        Bathroom = hr.Bathroom,
                        TV = hr.TV,
                        Minibar = hr.Minibar,
                        Desk = hr.Desk,
                        Sofa = hr.Sofa,
                        Heating = hr.Heating,
                        Telephone = hr.Telephone
                    }).ToList(),
                    AverageRoomsPrice = h.HotelRooms.Any() ? h.HotelRooms.Average(hr => hr.PricePerNight) : 0,
                })
                .ToListAsync();

            return new PagedResult<HotelDTO>
            {
                Items = hotels,
                TotalCount = totalCount,
                PageNumber = hotelSearchDTO.PageNumber,
                PageSize = hotelSearchDTO.PageSize,
                TotalPages = (int)Math.Ceiling(totalCount / (double)hotelSearchDTO.PageSize)
            };
        }

        public async Task<List<HotelRoomDTO>> GetFilteredRooms(HotelSearchDTO hotelSearchDTO)
        {
            var query = _dbContext.HotelRooms.Include(hr => hr.Hotel)
                .ThenInclude(hr => hr.City).AsQueryable();

            if (!string.IsNullOrEmpty(hotelSearchDTO.CityName))
            {
                query = query.Where(hr => hr.Hotel.City.Name.Contains(hotelSearchDTO.CityName));
            }

            if(hotelSearchDTO.DateFrom.HasValue && hotelSearchDTO.DateTo.HasValue)
            {
                query = query.Where(hr =>
                    hr.AvailableFrom <= hotelSearchDTO.DateTo &&
                    hr.AvailableTo >= hotelSearchDTO.DateFrom &&
                    !_dbContext.HotelReservations
                    .Any(res => res.RoomID == hr.RoomID &&
                    res.CheckInDate < hr.AvailableTo &&
                    res.CheckOutDate > hr.AvailableFrom
                    )
                );
            }

            if (hotelSearchDTO.Capacity.HasValue)
            {
                query = query.Where(hr => hr.Capacity >= hotelSearchDTO.Capacity.Value);
            }

            var rooms = await query.ToListAsync();

            return rooms.Select(r => new HotelRoomDTO
            {
                RoomID = r.RoomID,
                HotelName = r.Hotel.Name,
                Description = r.Hotel.Description,
                RoomNumber = r.RoomNumber,
                CityName = r.Hotel.City.Name,
                RoomType = r.RoomType,
                Capacity = r.Capacity,
                PricePerNight = r.PricePerNight,
                AvailableFrom = r.AvailableFrom,
                AvailableTo = r.AvailableTo,
                RoomImages = r.RoomImages,
                Metres = r.Metres,
                AC = r.AC,
                Bathroom = r.Bathroom,
                TV  = r.TV,
                Minibar = r.Minibar,
                Desk = r.Desk,
                Sofa = r.Sofa,
                Heating = r.Heating,    
                Telephone = r.Telephone,
            }).ToList();
        }

        public async Task<IActionResult> CreateReservation(HotelReservationDTO hotelReservationDTO)
        {
            var room = await _dbContext.HotelRooms.FindAsync(hotelReservationDTO.RoomID);
            if(room == null)
            {
                return new BadRequestObjectResult( new { error = "Room does not exist." });
            }
            if(hotelReservationDTO.CheckInDate >= hotelReservationDTO.CheckOutDate)
            {
                return new BadRequestObjectResult(new { error = "Check-out date must be after check-in date!" });
            }

            if(room.AvailableFrom.HasValue && room.AvailableTo.HasValue)
            {
                if(hotelReservationDTO.CheckInDate < room.AvailableFrom ||
                    hotelReservationDTO.CheckOutDate > room.AvailableTo)
                {
                    return new BadRequestObjectResult(new { error = "Room is not available for the selected dates." });
                }
            }

            Users user;

            if(hotelReservationDTO.UserID.HasValue)
            {
                user = await _dbContext.Users.FindAsync(hotelReservationDTO.UserID.Value);
                if(user == null)
                {
                    return new BadRequestObjectResult(new { error = "User does not exist." });
                    
                }
            }
            else
            {
                if(string.IsNullOrWhiteSpace(hotelReservationDTO.FirstName) || 
                   string.IsNullOrWhiteSpace(hotelReservationDTO.LastName) ||
                   string.IsNullOrWhiteSpace(hotelReservationDTO.Email))
                {
                    return new BadRequestObjectResult(new { error = "Non-registered users must provide first name, last name, and email." });
                    
                }

                user = new Users
                {
                    FirstName = hotelReservationDTO.FirstName,
                    LastName = hotelReservationDTO.LastName,
                    Email = hotelReservationDTO.Email,
                    Password = null,
                    Phone = null,
                    Address = null,
                    CityID = null,
                    BirthDate = null,
                    RegistrationDate = DateTime.Now
                };

                await _dbContext.Users.AddAsync(user);
                await _dbContext.SaveChangesAsync();                        
            }

            var totalDays = (hotelReservationDTO.CheckOutDate - hotelReservationDTO.CheckInDate).Days;
            var totalPrice = totalDays * room.PricePerNight;

            var reservation = new HotelReservations
            {
                UserID = user.UserID,
                RoomID = hotelReservationDTO.RoomID,
                CheckInDate = hotelReservationDTO.CheckInDate,
                CheckOutDate = hotelReservationDTO.CheckOutDate,
                Status = "Pending",
                TotalPrice = totalPrice
            };

            await _dbContext.HotelReservations.AddAsync(reservation);
            await _dbContext.SaveChangesAsync();

            return new OkObjectResult( new {
                message=$"Reservation created succesfully for user {user.FirstName} {user.LastName}.", 
                user = new
                {
                    user.UserID
                }
            }) ;

            //$"Reservation created succesfully for user ${user.FirstName} ${user.LastName}."
        }

        public async Task<bool> AddHotel(HotelDTO hotelDTO)
        {
            var hotel = new Hotels
            {
                Name = hotelDTO.Name,
                Description = hotelDTO.Description,
                Address = hotelDTO.Address,
                CityID = (await _dbContext.Cities.Where(c => c.Name == hotelDTO.CityName).FirstOrDefaultAsync())?.CityID ?? 0,
                Stars = hotelDTO.Stars,
                ContactPhone = hotelDTO.ContactPhone,
                Email = hotelDTO.Email,
                Images = hotelDTO.Images
            };
            foreach (var roomDto in hotelDTO.HotelRooms)
            {

                // Add new room
                var newRoom = new HotelRooms
                {
                    HotelID = hotel.HotelID,
                    Description = roomDto.Description,
                    RoomNumber = roomDto.RoomNumber,
                    RoomType = roomDto.RoomType,
                    Capacity = roomDto.Capacity,
                    PricePerNight = roomDto.PricePerNight,
                    AvailableFrom = roomDto.AvailableFrom,
                    AvailableTo = roomDto.AvailableTo,
                    RoomImages = roomDto.RoomImages,
                    Metres = roomDto.Metres,
                    AC = roomDto.AC,
                    Bathroom = roomDto.Bathroom,
                    TV = roomDto.TV,
                    Minibar = roomDto.Minibar,
                    Desk = roomDto.Desk,
                    Sofa = roomDto.Sofa,
                    Heating = roomDto.Heating,
                    Telephone = roomDto.Telephone
                };
                hotel.HotelRooms.Add(newRoom);
            }

                _dbContext.Hotels.Add(hotel);
            var result = await _dbContext.SaveChangesAsync();

            return result > 0;
        }

        public async Task<bool> UpdateHotelImages(int HotelId, List<string> imagesUrls)
        {
            var hotel = await _dbContext.Hotels.FindAsync(HotelId);
            
            if (hotel == null)
            {
                return false;
            }

            hotel.Images = imagesUrls;

            _dbContext.Hotels.Update(hotel);
            var result = await _dbContext.SaveChangesAsync();

            return result > 0;
                        
        }

        public async Task<List<HotelDTO>> GetAllAsync()
        {
            var hotelsEntities = await _dbContext.Hotels
                                                         .Include(h => h.City)
                                                         .Include(h => h.HotelRooms)
                                                         .ToListAsync();

            var hotelsDTO = hotelsEntities.Select(h => MapToDTO(h)).ToList();
            return hotelsDTO;
        }

        public async Task<HotelDTO?> GetByIdAsync(int id)
        {
            var hotel = await _dbContext.Hotels
                .Include(h => h.City)
                .Include(h => h.HotelRooms)
                .FirstOrDefaultAsync(h => h.HotelID == id);

            return hotel != null ? MapToDTO(hotel) : null;
        }

        public async Task<Hotels> AddAsync(Hotels hotel)
        {
            _dbContext.Hotels.Add(hotel);
            await _dbContext.SaveChangesAsync();
            return hotel;
        }

        public async Task<Hotels?> UpdateAsync(int id, Hotels updatedHotel)
        {
            var existingHotel = await _dbContext.Hotels.FindAsync(id);
            if (existingHotel == null) return null;

            existingHotel.Name = updatedHotel.Name;
            existingHotel.Description = updatedHotel.Description;
            existingHotel.Address = updatedHotel.Address;
            existingHotel.CityID = updatedHotel.CityID;
            existingHotel.Stars = updatedHotel.Stars;
            existingHotel.ContactPhone = updatedHotel.ContactPhone;
            existingHotel.Email = updatedHotel.Email;
            existingHotel.Images = updatedHotel.Images;
            existingHotel.Pool = updatedHotel.Pool;
            existingHotel.Shuttle = updatedHotel.Shuttle;
            existingHotel.Spa = updatedHotel.Spa;
            existingHotel.DisabledGuests = updatedHotel.DisabledGuests;
            existingHotel.RoomService = updatedHotel.RoomService;
            existingHotel.Wifi = updatedHotel.Wifi;
            existingHotel.Restaurant = updatedHotel.Restaurant;
            existingHotel.Parking = updatedHotel.Parking;
            existingHotel.Bar = updatedHotel.Bar;

            await _dbContext.SaveChangesAsync();
            return existingHotel;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var hotel = await _dbContext.Hotels.FindAsync(id);
            if (hotel == null) return false;

            _dbContext.Hotels.Remove(hotel);
            await _dbContext.SaveChangesAsync();
            return true;
        }

        private HotelDTO MapToDTO(Hotels h) =>
            new HotelDTO
            {
                HotelID = h.HotelID,
                Name = h.Name,
                Description = h.Description,
                Address = h.Address,
                CityName = h.City.Name,
                Stars = h.Stars,
                ContactPhone = h.ContactPhone,
                Email = h.Email,
                Images = h.Images,
                HotelRooms = h.HotelRooms.Select(r => new HotelRoomDTO
                {
                    RoomID = r.RoomID,
                    RoomType = r.RoomType,
                    PricePerNight = r.PricePerNight,
                    Capacity = r.Capacity
                }).ToList(),
                AverageRoomsPrice = h.HotelRooms.Count > 0 ? h.HotelRooms.Average(r => r.PricePerNight) : null,
                Pool = h.Pool,
                Shuttle = h.Shuttle,
                Spa = h.Spa,
                DisabledGuests = h.DisabledGuests,
                RoomService = h.RoomService,
                Wifi = h.Wifi,
                Restaurant = h.Restaurant,
                Parking = h.Parking,
                Bar = h.Bar
            };
    }

}
