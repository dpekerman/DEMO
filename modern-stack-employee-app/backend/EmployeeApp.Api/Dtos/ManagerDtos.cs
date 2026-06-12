namespace EmployeeApp.Api.Dtos;

public record ManagerDto(int Id, string Name, string Title, string? Phone, string? Address);
public record CreateManagerRequest(string Name, string Title, string? Phone, string? Address);
public record UpdateManagerRequest(string Name, string Title, string? Phone, string? Address);
