using EmployeeApp.Api.Dtos;

namespace EmployeeApp.Api.Services;

public interface IManagerService
{
    Task<List<ManagerDto>> GetManagersAsync();
    Task<ManagerDto?> GetManagerAsync(int id);
    Task<ManagerDto> CreateManagerAsync(CreateManagerRequest request);
    Task<bool> UpdateManagerAsync(int id, UpdateManagerRequest request);
    Task<bool> DeleteManagerAsync(int id);
}
