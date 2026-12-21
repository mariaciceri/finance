using Finances.Api.Dtos;
using Finances.Api.Repository;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using static Finances.Api.Mapper.MappingFunctions;

namespace Finances.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class FinancesController(IExpensesRepository context) : ControllerBase
{
   private readonly IExpensesRepository _context = context;
   
   [HttpGet]
   public async Task<IActionResult> GetExpenses()
   {
      var userId = User.FindFirst("sub")?.Value;
      var expenses = await _context.GetExpenses(userId!);
      var response = expenses.Select(MapToExpenseResponse);
      return Ok(response);
   }

   [HttpPost]
   public async Task<IActionResult> AddExpenseRequest(AddExpenseRequest request)
   {
      var category = await _context.CategoryExists(request.CategoryId);
      if (category == null) return BadRequest("Category not found");

      var userId = User.FindFirst("sub")?.Value;
      var newExpense = MapToExpense(request, userId!);
      newExpense.Category = category;
      
      var response = await _context.AddExpense(newExpense);
      return StatusCode(201, response);
   }

   [HttpDelete("{id}")]
   public async Task<IActionResult> DeleteExpense(int id)
   {
      var userId = User.FindFirst("sub")?.Value;
      
      bool isDeleted = await _context.DeleteExpense(id, userId);
      return isDeleted ? NoContent() : NotFound();
   }
   
   [HttpGet("categories")]
   public async Task<IActionResult> GetCategories()
   {
      var categories = await _context.GetCategories();
      var response = categories.Select(MapToCategoryResponse);
      return Ok(response);
   }

   [HttpPut("{id}")]
   public async Task<IActionResult> UpdateExpense(int id, UpdateExpenseRequest request)
   {
      var userId = User.FindFirst("sub")?.Value;
      
      var response = await _context.UpdateExpense(id, userId, request);
      return StatusCode(200, response);
   }
}
