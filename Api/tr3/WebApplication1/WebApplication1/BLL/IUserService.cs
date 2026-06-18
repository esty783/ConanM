using WebApplication1.Models;
using WebApplication1.Models.DTO;

namespace WebApplication1.BLL
{
    public interface IUserService
    {    
        void Add(UserDto user);
        void Remove(User user);
        User? Get(int id);
        List<User> Get();
    }
}
