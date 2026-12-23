namespace Finances.Api.Dtos;

public record MonthSummary(
    string Category,
    int Month,
    decimal Amount
);