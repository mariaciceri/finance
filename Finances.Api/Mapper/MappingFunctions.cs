using Finances.Api.Dtos;
using Finances.Api.Models;
using Mapster;

namespace Finances.Api.Mapper;

public static class MappingFunctions
{
    public static ExpenseResponse MapToExpenseResponse(Expense expense)
    {
        var expenseResponse = expense.Adapt<ExpenseResponse>();
        expenseResponse = expenseResponse with { Category = expense.Category.Name };
        return expenseResponse;
    }

    public static Expense MapToExpense(AddExpenseRequest request, string userId)
    {
        var expense = request.Adapt<Expense>();
        expense.UserId = userId;
        return expense;
    }

    public static Expense MapToExpense(UpdateExpenseRequest request, string userId)
    {
        var expense = request.Adapt<Expense>();
        expense.UserId = userId;
        return expense;
    }

    public static CategoryResponse MapToCategoryResponse(Category category)
    {
        var categoryResponse = category.Adapt<CategoryResponse>();
        categoryResponse = categoryResponse with { GroupName = category.Group.Name };
        return categoryResponse;
    }

    public static ClassificationResponse MapToClassificationResponse(Expense expense)
    {
        return new ClassificationResponse(
            Amount: expense.Amount,
            CategoryName: expense.Category.Group.Name
        );
    }
}