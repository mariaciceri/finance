namespace Finances.Api.Dtos;

public record ExpenseResponse(
    string Id, 
    string Name, 
    decimal Amount,
    string Description,
    DateTime Date,
    string Category
    );
    