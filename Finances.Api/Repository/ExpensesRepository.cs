using Finances.Api.Data;
using Finances.Api.Dtos;
using Finances.Api.Models;
using Microsoft.EntityFrameworkCore;
using static Finances.Api.Mapper.MappingFunctions;

namespace Finances.Api.Repository;

public class ExpensesRepository(FinanceDbContext context) : IExpensesRepository
{
    private readonly FinanceDbContext _dbContext = context;

    public Task<List<Expense>> GetExpenses(string userId)
                                                                                                                                                                                                                                              {
        return _dbContext.Expenses
            .Include(c => c.Category)
            .Where(u => u.UserId == userId)
            .ToListAsync();
    }

    public async Task<ExpenseResponse> AddExpense(Expense addExpenseRequest)
    {
        var userExists = await _dbContext.AppUsers
            .AnyAsync(u => u.Id == addExpenseRequest.UserId);

        if (!userExists)
        {
            _dbContext.AppUsers.Add(new AppUser { Id = addExpenseRequest.UserId });
        }
        
        _dbContext.Expenses.Add(addExpenseRequest);
        await _dbContext.SaveChangesAsync();
        return MapToExpenseResponse(addExpenseRequest);
    }

    public async Task<Category?> CategoryExists(int categoryId) =>
        await _dbContext.Categories.FirstOrDefaultAsync(id => id.Id == categoryId);

    public Task<List<Category>> GetCategories()
    {
        return _dbContext.Categories
            .Include(c => c.Group)
            .ToListAsync();
    }

    public async Task<bool> DeleteExpense(int id, string userId)
    {
        var expense = await _dbContext.Expenses.FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
        if (expense is null) return false;

        _dbContext.Expenses.Remove(expense);
        await _dbContext.SaveChangesAsync();
        return true;
    }

    public async Task<ExpenseResponse?> UpdateExpense(int id, string userId, UpdateExpenseRequest request)
    {
        var expense = await _dbContext.Expenses
            .Include(e => e.Category)
            .FirstOrDefaultAsync(e => e.Id == id && e.UserId == userId);
        if (expense is null) return null;
        
        Console.WriteLine($"id={request.Id}, id={id}, userId={userId}");

        expense.Name = request.Name;
        expense.Amount = request.Amount;
        expense.Description = request.Description;
        expense.Date = DateTime.SpecifyKind(request.Date, DateTimeKind.Utc);

        var category = await _dbContext.Categories.FindAsync(request.CategoryId);
        if (category is null) return null;
        
        expense.Category = category;
        expense.UpdatedAt = DateTime.UtcNow;
        
        await _dbContext.SaveChangesAsync();
        return MapToExpenseResponse(expense);
    }
}