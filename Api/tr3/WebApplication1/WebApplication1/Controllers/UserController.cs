using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using WebApplication1.BLL;
using WebApplication1.Models;
using WebApplication1.Models.DTO;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : Controller
    {
        private readonly IUserService userService;
        public UserController(IUserService userService)
        {
            this.userService = userService;
        }

        // GET: api/<StoreController>
        [HttpGet]
        public IEnumerable<User> Get()
        {
            return userService.Get();

        }
        // GET api/<StoreController>/5
        [HttpGet("{id}")]
        public User Get(int id)
        {
            return userService.Get(id);
        }
        // POST api/<StoreController>
        [HttpPost]
        public void Post([FromBody] UserDto value)
        {
            userService.Add(value);
        }
        // PUT api/<StoreController>/5
        [HttpPut("{id}")]
        public void Put(int id, [FromBody] string value)
        {
        }

        // DELETE api/<StoreController>/5
        [HttpDelete("{id}")]
        public void Delete(int id)
        {
            /// storeSrevice.Remove()
        }

    }
}
