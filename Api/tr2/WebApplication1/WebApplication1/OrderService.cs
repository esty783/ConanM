namespace WebApplication1
{
    public class OrderService : IOrderService
    {
        private readonly ICoffeeService _coffeeService;
        private readonly ILoggerService _loggerService;

        public OrderService()
        {
            
        }
        public OrderService(ICoffeeService coffeeService, ILoggerService loggerService)
        {
            _coffeeService = coffeeService;
            _loggerService = loggerService;
        }
        public void func(int count)
        {
            for (int i = 0; i < count; i++)
            {
                _coffeeService.make();
            }
            _loggerService.funclogger("הזמנה נוצרה");
        }
    }
}
