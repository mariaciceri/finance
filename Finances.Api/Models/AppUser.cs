using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class AppUser
{
    public required string Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<Expense> Expenses { get; set; } = [];
    public List<MonthlyProfile> MonthlyProfiles { get; set; } = [];
}