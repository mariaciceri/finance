using Finances.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Finances.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ReportController(ReportService service) : ControllerBase
{
    private readonly ReportService _service = service;
    
    [HttpGet]
    public async Task<IActionResult> GetReportInfo(DateTime from, DateTime to)
    {
        var userId = User.FindFirst("sub")?.Value;
        var expenses = await _service.GetReportInfo(userId!, from, to);
        
        return Ok(expenses);
    }
}