using Finances.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Finances.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class OnnxController(OnnxService service) : ControllerBase
{
    private readonly OnnxService _service = service;

    [HttpGet]
    public async Task<IActionResult> GetProfile(DateTime from, DateTime to)
    {
        var userId = User.FindFirst("sub")?.Value;
        var response = await _service.GetProfile(userId!);
        return Ok(response);
    }
}