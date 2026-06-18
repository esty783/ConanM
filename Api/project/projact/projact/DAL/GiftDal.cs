using projact.models;

namespace projact.DAL
{
    public class GiftDal:IGiftDal
    {
        private List<Gift>gifts = new List<Gift>();
        public void Add(Gift gift)
        {
            gifts.Add(gift);
        }
        public void Remove(Gift gift)
        {
            gifts.Remove(gift);
        }
        public void updete(Gift giftA) 
        {
          Gift gift=gifts.Find(x => x.Id ==giftA. Id);
            gift.Id =giftA.Id;
            gift.Name=giftA.Name;
            gift.Price=giftA.Price;
            gift.DonatorName=giftA.DonatorName;
            gift.NumOfCostermes=giftA.NumOfCostermes;
        }

        public Gift? GetByName(string Name)
        {
            throw new NotImplementedException();
        }

        public Gift? GetNumOfCostermes(string NumOfCostermes)
        {
            throw new NotImplementedException();
        }

        public List<Gift> SearchGifts(string? name = null, string? donatorName = null, int? numOfCostermes = null)
        {
            return gifts
                .Where(g =>
                    (string.IsNullOrEmpty(name) || string.Equals(g.Name, name, StringComparison.OrdinalIgnoreCase)) &&
                    (string.IsNullOrEmpty(donatorName) || string.Equals(g.DonatorName, donatorName, StringComparison.OrdinalIgnoreCase)) &&
                    (!numOfCostermes.HasValue || g.NumOfCostermes == numOfCostermes.Value)
                )
                .ToList();
        }

        public List<Gift> GetByDonator(string donatorName)
        {
            throw new NotImplementedException();
        }

        public Gift? GetNumOfCostemes(int NumOfCostemes)
        {
            throw new NotImplementedException();
        }
    }
}

