using AutoMapper;
using WebApplication1.DAL;
using WebApplication1.Models;
using WebApplication1.Models.DTO;

namespace WebApplication1.BLL
{
    public class UserService : IUserService
    {
        private readonly IUserDal userDal;
        private readonly IMapper mapper;

        public UserService(IUserDal userDal, IMapper mapper)
        {
            this.userDal = userDal;
            this.mapper = mapper;
        }
        public void Add(UserDto usered)
        {
            var user = mapper.Map<User>(usered);
            userDal.Add(user);   
        }
        public void Remove(User user)
        {
            userDal.Remove(user);
        }
        public User? Get(int id)
        {
            return userDal.Get(id);
        }

        public List<User> Get()
        {
            return userDal.Get();   
        }

    }

}

