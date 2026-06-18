using WebApplication1.Models;

namespace WebApplication1.DAL
{
    public interface IUserDal
    {
        void Add (User user);
        void Remove (User user);
        User? Get(int id);
        List<User> Get();
    }
}
