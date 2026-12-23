using System.Security.Claims;
using Finances.Api.Dtos;
using Finances.Api.Models;
using Finances.Api.Repository;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Finances.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class RecurringExpensesController(IExpensesRepository repository) : ControllerBase
{
    private string UserId => User.FindFirstValue("sub")!;
    
    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await repository.GetRecurringAsync(UserId));

    [HttpPost]
    public async Task<IActionResult> Create(RecurringExpenseRequest request)
    {
        var item = await repository.CreateRecurringAsync(request, UserId);
        return item is null ? BadRequest("Category not found") : Ok(item);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, RecurringExpenseRequest request)
    {
        var item = await repository.UpdateRecurringAsync(id, request, UserId);
        return item is null ? NotFound("Expense or category not found") : Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id) =>
        await repository.DeleteRecurringAsync(id, UserId) ? NoContent() : NotFound();
}