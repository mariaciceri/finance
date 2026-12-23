using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class RecurringExpense
{
    public int Id { get; set; }
    [MaxLength(50)]
    public required string Name { get; set; }
    [Range(0.01, double.MaxValue)]
    public decimal Amount { get; set; }
    [Range(1, 31)]
    public int DayOfMonth { get; set; }
    public required string UserId { get; set; }
    public int CategoryId { get; set; }
    public Category? Category { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? LastAddedMonth { get; set; }
}