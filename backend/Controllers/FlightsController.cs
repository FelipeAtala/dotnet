using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FlightsController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetFlights()
        {
            var flights = new List<object>
            {
                new { Id = 1, Number = "MOCK-001", From = "Warszawa", To = "Paryż", Seats = 50 },
                new { Id = 2, Number = "MOCK-002", From = "Wrocław", To = "Berlin", Seats = 12 }
            };

            return Ok(flights);
        }

        [HttpPost("book")]
        public IActionResult BookFlight([FromBody] object bookingRequest)
        {
            return Ok(new { message = "" });
        }
    }
}