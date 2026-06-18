namespace projact.models.DTO
{
    public class DonatorDto
    {
        public string name { get; set; }
        public int countOfDiner { get; set; }
        public string email { get; set; }
        List<Gift> giftsOfDonator { get; set; } = new List<Gift>();
    }
}
