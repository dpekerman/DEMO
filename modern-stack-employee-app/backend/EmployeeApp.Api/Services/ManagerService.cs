using EmployeeApp.Api.Data;
using EmployeeApp.Api.Dtos;
using EmployeeApp.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeApp.Api.Services;

public class ManagerService : IManagerService
{
    private readonly AppDbContext _db;

    public ManagerService(AppDbContext db) => _db = db;

    public async Task<List<ManagerDto>> GetManagersAsync()
    {
        return await _db.Managers.AsNoTracking()
            .OrderBy(m => m.Name)
            .Select(m => new ManagerDto(m.Id, m.Name, m.Title, m.Phone, m.Address))
            .ToListAsync();
    }

    public async Task<ManagerDto?> GetManagerAsync(int id)
    {
        return await _db.Managers.AsNoTracking()
            .Where(m => m.Id == id)
            .Select(m => new ManagerDto(m.Id, m.Name, m.Title, m.Phone, m.Address))
            .FirstOrDefaultAsync();
    }

    public async Task<ManagerDto> CreateManagerAsync(CreateManagerRequest request)
    {
        var manager = new Manager
        {
            Name = request.Name,
            Title = request.Title,
            Phone = request.Phone,
            Address = request.Address
        };

        _db.Managers.Add(manager);
        await _db.SaveChangesAsync();

        return new ManagerDto(manager.Id, manager.Name, manager.Title, manager.Phone, manager.Address);
    }

    public async Task<bool> UpdateManagerAsync(int id, UpdateManagerRequest request)
    {
        var manager = await _db.Managers.FindAsync(id);
        if (manager is null) return false;

        manager.Name = request.Name;
        manager.Title = request.Title;
        manager.Phone = request.Phone;
        manager.Address = request.Address;

        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteManagerAsync(int id)
    {
        var manager = await _db.Managers.FindAsync(id);
        if (manager is null) return false;

        _db.Managers.Remove(manager);
        await _db.SaveChangesAsync();
        return true;
    }
}
