using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class Expense
{
    public int Id { get; set; }
    [MaxLength(50)]
    public required string Name { get; set; } 
    [MaxLength(200)]
    public required string Description { get; set; }
    [Range(0.01, double.MaxValue)]
    public decimal Amount { get; set; }
    public DateTime Date { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public required string UserId { get; set; }
    public AppUser? User { get; set; }
    public int CategoryId { get; set; }
    public Category? Category { get; set; }
    public int? RecurringExpenseId { get; set; }
}