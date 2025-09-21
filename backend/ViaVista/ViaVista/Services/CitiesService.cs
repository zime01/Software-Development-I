using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class CitiesService(AppDbContext _dbContext)
    {
        public async Task<List<CityDTO>> GetAllCities()
        {
            return await _dbContext.Cities
                .Include(c => c.Country)
                .Select(c => new CityDTO
                {
                    CityID = c.CityID,
                    Name = c.Name,
                    CountryID = c.CountryID,
                    CountryName = c.Country.Name,
                }).ToListAsync();
        }

        public async Task<List<string>> GetCitiesDynamically(string query)
        {
            //if (string.IsNullOrEmpty(query))
            //    return BadRequest("Query parameter is required");

            return await _dbContext.Cities
                .Where(c => c.Name.Contains(query))
                .Select(c => c.Name)
                .Distinct()
                .ToListAsync();

            
        }

        public async Task<bool> AddCity(CityDTO cityDTO)
        {
            var country = await _dbContext.Countries.FirstOrDefaultAsync(c => c.Name == cityDTO.CountryName);
            
            if (country == null)
            {
                return false;
            }

            var city = new Cities
            {
                Name = cityDTO.Name,
                CountryID = country.CountryID
            };

            _dbContext.Add(city);

            var result = await _dbContext.SaveChangesAsync();

            return result > 0;

        }
    }
}
