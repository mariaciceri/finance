using Finances.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Finances.Api.Data;

public class FinanceDbContext(DbContextOptions<FinanceDbContext> opts) : DbContext(opts)
{
    public DbSet<Expense> Expenses { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<CategoryGroup> CategoryGroups { get; set; }
    public DbSet<AppUser> AppUsers { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        SeedCategories(modelBuilder);
    }

    private static void SeedCategories(ModelBuilder modelBuilder)
    {
        (string Group, string[] Categories)[] data =
        [
            ("Groceries", ["Supermarket", "Specialty food", "Bulk shopping"]),
            ("Dining and drinks", ["Restaurants", "Fast food", "Bars", "Liquor and wine"]),
            ("Transport and car", [
                "Fuel", "Public transport", "Taxi", "Tolls",
                "Car repair and parts", "Car wash and towing"
            ]),
            ("Shopping", [
                "Clothing and shoes", "Electronics and computers", "Furniture and home",
                "Hardware and DIY", "Garden and flowers", "Books and hobbies", "Sports gear",
                "Gifts and jewelry", "Department and discount stores",
                "Pet Shopping"
            ]),
            ("Health and personal care", [
                "Doctor and hospital", "Dentist", "Eyes and glasses", "Pharmacy", "Beauty and hair"
            ]),
            ("Bills and services", [
                "Electricity, water and gas", "Phone and internet", "TV and cable", "Insurance",
                "Taxes and accounting", "Legal services", "Money transfer", "Post and shipping",
                "Cleaning and laundry", "Home repairs"
            ]),
            ("Entertainment", [
                "Cinema and shows", "Sports and clubs", "Games and apps", "Betting", "Parks and attractions"
            ]),
            ("Travel", ["Flights", "Hotels", "Cruises and trips"]),
            ("Other", ["Other"])
        ];

        var groups = new List<CategoryGroup>();
        var categories = new List<Category>();

        for (var g = 0; g < data.Length; g++)
        {
            var groupId = g + 1;
            groups.Add(new CategoryGroup { Id = groupId, Name = data[g].Group });

            for (var c = 0; c < data[g].Categories.Length; c++)
            {
                categories.Add(new Category
                {
                    Id = groupId * 100 + c + 1,
                    Name = data[g].Categories[c],
                    GroupId = groupId
                });
            }
        }

        modelBuilder.Entity<CategoryGroup>().HasData(groups);
        modelBuilder.Entity<Category>().HasData(categories);
    }
}