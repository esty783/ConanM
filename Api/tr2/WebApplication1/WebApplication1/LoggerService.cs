namespace WebApplication1
{
    public class LoggerService : ILoggerService
    {
        public void funclogger(string str)
        {
            Console.WriteLine(str);
        }
    }
}
