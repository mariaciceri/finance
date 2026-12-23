using Finances.Api.Dtos;
using Finances.Api.Models;

namespace Finances.Api.Repository;

public interface IExpensesRepository
{
    Task<List<Expense>> GetExpenses(string userId, DateTime? from, DateTime? to);
    Task<ExpenseResponse> AddExpense(Expense expense);
    Task<Category?> CategoryExists(int categoryId);
    Task<List<Category>> GetCategories();
    Task<bool> DeleteExpense(int id, string userId);
    Task<ExpenseResponse?> UpdateExpense(int id, string userId, UpdateExpenseRequest updateRequest);
    Task<MonthlyProfileInfo> SaveUserProfile(string userId, int profileId, DateOnly month);
    Task<MonthlyProfile?> GetProfile(string userId, DateOnly month);
    Task AddDueExpenses(string userId);
    Task<List<RecurringExpense>> GetRecurringAsync(string userId);
    Task<RecurringExpense?> CreateRecurringAsync(RecurringExpenseRequest request, string userId);
    Task<RecurringExpense?> UpdateRecurringAsync(int id, RecurringExpenseRequest request, string userId);
    Task<bool> DeleteRecurringAsync(int id, string userId);

}