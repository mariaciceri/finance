using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Dtos;

public record UpdateExpenseRequest(
    int Id,
    [MaxLength(50)] 
    string Name,
    [Range(0.01, double.MaxValue)] 
    decimal Amount,
    [MaxLength(200)] 
    string Description,
    DateTime Date,
    int CategoryId
);