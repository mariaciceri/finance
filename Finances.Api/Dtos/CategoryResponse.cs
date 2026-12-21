namespace Finances.Api.Dtos;

public record CategoryResponse(
        int Id,
        string Name,
        string GroupName
    );