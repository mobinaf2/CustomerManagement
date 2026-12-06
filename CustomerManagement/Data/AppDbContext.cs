
using System.Data.Entity;
using CustomerManagement.Models;

namespace CustomerManagement.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext()
            : base("CustomerConnection")
        {
        }

        public DbSet<Customer> Customers { get; set; }
    }
}
