using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class coffeeHome : ControllerBase
    {

        static List<order> order = new List<order>();
        private readonly IOrderService _orderService;
        public coffeeHome(IOrderService orderService)
        {
            _orderService = orderService;
        }
        // GET: api/<coffeeHome>
        [HttpGet]
        public List<order> Get()
        {
            return order;
        }

        

        // POST api/<coffeeHome>
        [HttpPost]
        public void Post([FromBody] int count)
        {
            order.Add(new(count));
            _orderService.func(count);
        }
     
    }
}
