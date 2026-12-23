namespace Finances.Api.Dtos;

public record ReportDto(
    Dictionary<int, decimal> TotalsByMonth,
    List<CategorySummary> Categories,
    List<LastTwoMonthsSummary> LastTwoMonths
);