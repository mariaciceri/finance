using Finances.Api.Data;
using Finances.Api.Dtos;
using Finances.Api.Models;
using Microsoft.EntityFrameworkCore;
using static Finances.Api.Mapper.MappingFunctions;

namespace Finances.Api.Repository;

public class ExpensesRepository(FinanceDbContext context) : IExpensesRepository
{
    private readonly FinanceDbContext _dbContext = context;

    public Task<List<Expense>> GetExpenses(string userId, DateTime? from, DateTime? to)
    {
        var query = _dbContext.Expenses
            .Include(c => c.Category)
            .ThenInclude(g => g.Group)
            .Where(u => u.UserId == userId);

        if (from.HasValue)
        {
            var start = DateTime.SpecifyKind(from.Value.Date, DateTimeKind.Utc);
            query = query.Where(e => e.Date >= start);
        }

        if (to.HasValue)
        {
            var end = DateTime.SpecifyKind(to.Value.Date.AddDays(1), DateTimeKind.Utc);
            query = query.Where(e => e.Date < end);
        }

        return query.ToListAsync();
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

    public async Task<MonthlyProfileInfo> SaveUserProfile(string userId, int profileId, DateOnly month)
    {
        _dbContext.MonthlyProfiles.Add(new MonthlyProfile
        {
            AppUserId = userId,
            ProfileId = profileId,
            Month = month
        });
        
        await _dbContext.SaveChangesAsync();
        var name = await _dbContext.Profiles
            .Where(p => p.Id == profileId)
            .Select(p => p.Name)
            .FirstAsync();

        return new MonthlyProfileInfo(profileId, name);
    }
    
    public async Task<MonthlyProfile?> GetProfile(string userId, DateOnly month)
    {
        return await _dbContext.MonthlyProfiles
            .AsNoTracking()
            .Include(m => m.Profile)
            .FirstOrDefaultAsync(m => m.AppUserId == userId && m.Month == month);
    }
}