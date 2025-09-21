using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ViaVista.Data;
using ViaVista.Data.DTOs;
using ViaVista.Data.Models;
using ViaVista.Services;

namespace ViaVista.Controllers
{
    [Route("api/[controller][action]")]
    [ApiController]
    public class CountriesController : ControllerBase
    {
        private readonly CountriesService _countriesService;

        public CountriesController(CountriesService countriesService)
        {
            _countriesService = countriesService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CountryDTO>>> GetAll()
        {
            var countries = await _countriesService.GetAllCountries();

            return Ok(countries);
        }

        [HttpPost]
        public async Task<ActionResult> Add([FromBody] CountryDTO countryDTO)
        {
            var isAdded = await _countriesService.AddCountry(countryDTO);
            
            if(!isAdded)
            {
                return BadRequest("Invalid country data");
            }

            return Ok("Country added succesfully");
        }
    }
}
