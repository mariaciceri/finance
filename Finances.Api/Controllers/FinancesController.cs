using Finances.Api.Dtos;
using Finances.Api.Repository;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using static Finances.Api.Mapper.MappingFunctions;

namespace Finances.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class FinancesController(IExpensesRepository repository) : ControllerBase
{
   private readonly IExpensesRepository _repository = repository;
   
   [HttpGet]
   public async Task<IActionResult> GetExpenses(DateTime? from, DateTime? to)
   {
      var userId = User.FindFirst("sub")?.Value;
      await repository.AddDueExpenses(userId!); 
      var expenses = await _repository.GetExpenses(userId!, from, to);
      var response = expenses.Select(MapToExpenseResponse);
      return Ok(response);
   }

   [HttpPost]
   public async Task<IActionResult> AddExpenseRequest(AddExpenseRequest request)
   {
      var category = await _repository.CategoryExists(request.CategoryId);
      if (category == null) return BadRequest("Category not found");

      var userId = User.FindFirst("sub")?.Value;
      var newExpense = MapToExpense(request, userId!);
      newExpense.Category = category;
      
      var response = await _repository.AddExpense(newExpense);
      return StatusCode(201, response);
   }

   [HttpDelete("{id}")]
   public async Task<IActionResult> DeleteExpense(int id)
   {
      var userId = User.FindFirst("sub")?.Value;
      
      bool isDeleted = await _repository.DeleteExpense(id, userId);
      return isDeleted ? NoContent() : NotFound();
   }
   
   [HttpGet("categories")]
   public async Task<IActionResult> GetCategories()
   {
      var categories = await _repository.GetCategories();
      var response = categories.Select(MapToCategoryResponse);
      return Ok(response);
   }

   [HttpPut("{id}")]
   public async Task<IActionResult> UpdateExpense(int id, UpdateExpenseRequest request)
   {
      var userId = User.FindFirst("sub")?.Value;
      
      var response = await _repository.UpdateExpense(id, userId, request);
      return StatusCode(200, response);
   }
}
