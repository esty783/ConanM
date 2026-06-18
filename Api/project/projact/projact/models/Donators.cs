namespace projact.models
{
    public class Donators
    {
        public int id { get; set; }

        public string name { get; set; }
        public string email { get; set; }
        public string phone { get; set; }
        List<Gift> giftsOfDonator { get; set; } = new List<Gift>();
    }
}
