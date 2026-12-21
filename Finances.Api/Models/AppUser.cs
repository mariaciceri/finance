using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class AppUser
{
    [MaxLength(100)]
    public required string Id { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<Expense> Expenses { get; set; } = [];
}