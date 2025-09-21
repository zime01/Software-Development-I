using Microsoft.EntityFrameworkCore;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;

namespace ViaVista.Services
{
    public class CountriesService(AppDbContext _dbContext)
    {
        public async Task<List<CountryDTO>> GetAllCountries()
        {
            return await _dbContext.Countries.
                Select(c => new CountryDTO
                {
                    CountryID = c.CountryID,
                    Name = c.Name,
                }).ToListAsync();
        }

        public async Task<bool> AddCountry(CountryDTO countryDTO)
        {
            if(string.IsNullOrEmpty(countryDTO.Name))
            {
                return false;
            }

            var country = new Countries
            {
                Name = countryDTO.Name,
            };

            _dbContext.Add(country);
            var result  = await _dbContext.SaveChangesAsync();

            return result > 0;
        }
    }
}
