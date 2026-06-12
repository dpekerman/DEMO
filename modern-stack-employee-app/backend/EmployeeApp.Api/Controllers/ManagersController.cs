using EmployeeApp.Api.Dtos;
using EmployeeApp.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ManagersController : ControllerBase
{
    private readonly IManagerService _managerService;
    private readonly IEmployeeService _employeeService;

    public ManagersController(IManagerService managerService, IEmployeeService employeeService)
    {
        _managerService = managerService;
        _employeeService = employeeService;
    }

    [HttpGet]
    public async Task<ActionResult<List<ManagerDto>>> GetManagers()
        => Ok(await _managerService.GetManagersAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ManagerDto>> GetManager(int id)
    {
        var manager = await _managerService.GetManagerAsync(id);
        return manager is null ? NotFound() : Ok(manager);
    }

    [HttpPost]
    public async Task<ActionResult<ManagerDto>> CreateManager(CreateManagerRequest request)
    {
        var manager = await _managerService.CreateManagerAsync(request);
        return CreatedAtAction(nameof(GetManager), new { id = manager.Id }, manager);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateManager(int id, UpdateManagerRequest request)
        => await _managerService.UpdateManagerAsync(id, request) ? NoContent() : NotFound();

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteManager(int id)
        => await _managerService.DeleteManagerAsync(id) ? NoContent() : NotFound();

    [HttpGet("{id:int}/employees")]
    public async Task<ActionResult<List<EmployeeDto>>> GetEmployeesForManager(int id, [FromQuery] string? search)
        => Ok(await _employeeService.GetEmployeesAsync(search, managerId: id));
}
