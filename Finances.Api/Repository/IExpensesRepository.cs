using Finances.Api.Dtos;
using Finances.Api.Models;

namespace Finances.Api.Repository;

public interface IExpensesRepository
{
    Task<List<Expense>> GetExpenses(string userId);
    Task<ExpenseResponse> AddExpense(Expense expense);
    Task<Category?> CategoryExists(int categoryId);
    Task<List<Category>> GetCategories();
    Task<bool> DeleteExpense(int id, string userId);
    Task<ExpenseResponse?> UpdateExpense(int id, string userId, UpdateExpenseRequest updateRequest);
}