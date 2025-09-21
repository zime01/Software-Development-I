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
    public class CitiesController : ControllerBase
    {
        //private readonly AppDbContext _appDbContext;

        //public CitiesController(AppDbContext appDbContext)
        //{
        //    _appDbContext = appDbContext;
        //}

        private readonly CitiesService _citiesService;

        public CitiesController(CitiesService citiesService)
        {
            _citiesService = citiesService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CityDTO>>> GetAllCities()
        {
            var cities = await _citiesService.GetAllCities();

            if(!cities.Any())
            {
                return BadRequest("No cities found");
            }

            return Ok(cities);
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<string>>> GetCitiesDynamically([FromQuery] string query)
        {
            var cities = await _citiesService.GetCitiesDynamically(query);

            return Ok(cities);
        }

        //[HttpGet]
        //public async Task<ActionResult<IEnumerable<string>>> GetCitiesFromInput([FromQuery] string query)
        //{
        //    if (string.IsNullOrEmpty(query))
        //        return BadRequest("Query parameter is required");

        //    var cities = await _appDbContext.Hotels
        //        .Where(h => h.City.Name.Contains(query))
        //        .Select(h => h.City.Name)
        //        .Distinct()
        //        .ToListAsync();

        //    return Ok(cities);
        //}

        [HttpPost]
        public async Task<ActionResult> AddCity([FromBody] CityDTO cityDTO)
        {
            // ako dodam u DTO required ili maxlenght
            //if (!ModelState.IsValid)
            //{
            //    return BadRequest(ModelState);
            //}

            var isAdded = await _citiesService.AddCity(cityDTO);

            if(!isAdded)
            {
                return BadRequest("Failed to add city");
            }

            return Ok("City added succesfully");
        }
    }
}
