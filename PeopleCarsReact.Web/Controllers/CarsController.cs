using Microsoft.AspNetCore.Mvc;
using PeopleCarsReact.Data;

namespace PeopleCarsReact.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CarsController : ControllerBase
    {
        private string _connectionString;

        public CarsController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }
        [HttpGet("cars")]
        public List<Cars> GetCars()
        {
            var repo = new PeopleCarsRepository(_connectionString);
            return repo.GetAllCars();
        }
        [HttpPost]
        public void AddCars(Cars car)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            repo.AddCars(car);
        }
        [HttpGet("person/{personId}")]
        public List<Cars> GetAllCars(int personId)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            var allCars = repo.GetAllCars();
            return allCars.Where(c => c.PersonId == personId).ToList();
        }
        [HttpPost]
        [Route("deletecarsbypersonId")]
        public void DeleteCarsByPersonId(int personId)
        {
            var repo = new PeopleCarsRepository(_connectionString);
            repo.DeleteCarsByPersonId(personId);


        }
    }
}
