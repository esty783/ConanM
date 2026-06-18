using Microsoft.EntityFrameworkCore;
using projact.models;
using System;

namespace projact.DAL
{
    public class ProjectDbContext : DbContext
    {
        public ProjectDbContext(DbContextOptions<ProjectDbContext> options) : base(options) { }
    }

}
