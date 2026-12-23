using Finances.Api.Dtos;
using Finances.Api.Models;
using Finances.Api.Repository;

namespace Finances.Api.Services;

public class ReportService(IExpensesRepository repository)
{
    private readonly IExpensesRepository _repository = repository;

    public async Task<ReportDto> GetReportInfo(string userId, DateTime from, DateTime to)
    {
        var expenses = await _repository.GetExpenses(userId, from, to); //the last 12 months
        var groupByMonth = GroupByMonth(expenses);
        var mostUsed = GetMostUsedCatAndCatGroup(expenses);
        var lastTwoMonths = GetLastTwoMonths(expenses);
        
        return new ReportDto(groupByMonth, mostUsed, lastTwoMonths);
    }

    private static Dictionary<int, decimal> GroupByMonth(List<Expense> expenses)
    {
        return expenses
            .GroupBy(e => e.Date.Month)
            .ToDictionary(
                sum => sum.Key,
                sum => sum.Sum(e => e.Amount)
            );
    }

    private static List<CategorySummary> GetMostUsedCatAndCatGroup(List<Expense> expenses)
    {
        if (expenses.Count == 0) return [];
        var lastMonth = DateTime.UtcNow.AddMonths(-1);

        var latestMonthExpenses = expenses
            .Where(e => e.Date.Year == lastMonth.Year && e.Date.Month == lastMonth.Month)
            .ToList();

        var groupTotals = latestMonthExpenses
            .GroupBy(e => e.Category.Group.Name)
            .ToDictionary(
                g => g.Key,
                g => g.Sum(e => e.Amount)
            );

        return latestMonthExpenses
            .GroupBy(e =>
                new { Category = e.Category.Name, Group = e.Category.Group.Name }
            )
            .Select(g => new CategorySummary(
                g.Key.Category,
                g.Key.Group,
                g.Sum(e => e.Amount),
                groupTotals[g.Key.Group]))
            .OrderByDescending(s => s.CategoryTotal)
            .ToList();
    }

    private static List<LastTwoMonthsSummary> GetLastTwoMonths(List<Expense> expenses)
    {
        var now = DateTime.UtcNow;
        var thisMonth = new DateTime(now.Year, now.Month, 1, 0, 0, 0, DateTimeKind.Utc);
        var monthBefore = thisMonth.AddMonths(-2);

        return expenses
            .Where(e => e.Date >= monthBefore && e.Date < thisMonth)
            .GroupBy(e => new { Group = e.Category.Group.Name, e.Date.Month })
            .Select(g => new LastTwoMonthsSummary(
                g.Key.Group,
                g.Key.Month,
                g.Sum(e => e.Amount)))
            .ToList();
    }
}