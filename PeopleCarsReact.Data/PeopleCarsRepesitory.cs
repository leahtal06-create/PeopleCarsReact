using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace PeopleCarsReact.Data
{
    public class PeopleCarsRepository
    {
        private readonly string _connectionString;

        public PeopleCarsRepository(string connectionString)
        {
            _connectionString = connectionString;
        }
        public List<Person> GetAllPeople()
        {
            using var context = new PeopleCarsReactDataContext(_connectionString);
            return context.People.ToList();

        }
            public List<Cars> GetAllCars()
        {
            using var context = new PeopleCarsReactDataContext(_connectionString);
            return context.Cars.ToList();
        }
        public void AddPerson(Person person)
        {
            using var context = new PeopleCarsReactDataContext(_connectionString);
            context.People.Add(person);
            context.SaveChanges();
        }
        public void AddCars(Cars cars)
        {
            using var context = new PeopleCarsReactDataContext(_connectionString);
            context.Cars.Add(cars);
            context.SaveChanges();
        }

        public void DeleteCarsByPersonId(int personId)
        {
            using var context = new PeopleCarsReactDataContext(_connectionString);
            var carsToDelete = context.Cars.Where(c => c.PersonId == personId).ToList();
            context.Cars.RemoveRange(carsToDelete);
            context.SaveChanges();
        }
    }
}
