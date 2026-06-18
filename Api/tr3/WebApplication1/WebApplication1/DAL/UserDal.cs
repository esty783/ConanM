using WebApplication1.Models;

namespace WebApplication1.DAL
{
    public class UserDal : IUserDal
    {
        private List<User> users =new List<User>();
        public void Add(User user)
        {
            users.Add(user);
        }
        public void Remove(User user)
        {
            users.Remove(user);
        }
        public User? Get(int id)
        {
            return users.FirstOrDefault(x => x.Id == id);
        }

        public List<User> Get()
        {
            return users;
        }

    }
}
