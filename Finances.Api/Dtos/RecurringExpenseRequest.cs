using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Dtos;

public record RecurringExpenseRequest(
    [Required, MaxLength(50)] 
    string Name,
    [Range(0.01, double.MaxValue)] 
    decimal Amount,
    [Range(1, 31)] 
    int DayOfMonth,
    int CategoryId
);