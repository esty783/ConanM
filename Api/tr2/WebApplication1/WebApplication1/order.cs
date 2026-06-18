namespace WebApplication1
{
    public class order
    {
        public int Id { get; set; }
        public int NumOfCoffee { get; set; }
        public order( int NumOfCoffee)
        {
            this.Id = 1;   
            this.NumOfCoffee = NumOfCoffee;
        }
    }
}