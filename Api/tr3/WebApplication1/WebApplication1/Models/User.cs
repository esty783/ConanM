namespace WebApplication1.Models
{
    public class User
    {
        public string name { get; set; }
        public string email { get; set; }
        public int Id { get; internal set; }
        public int phone { get; set; }
        public string Address { get; set; }

    }
}
