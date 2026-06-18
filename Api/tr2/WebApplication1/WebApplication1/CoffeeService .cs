namespace WebApplication1
{
    public class CoffeeService : ICoffeeService
    {
        private readonly ILoggerService _loggerService;
        public CoffeeService(ILoggerService loggerService)
        {
            _loggerService = loggerService; 
        }

        public void make()
        {
            Console.WriteLine("הכנת קפה");
            _loggerService.funclogger("קפה מוכן");
        }
    }
}
