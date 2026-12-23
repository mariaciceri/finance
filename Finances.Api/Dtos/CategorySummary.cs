namespace Finances.Api.Dtos;

public record CategorySummary(
    string CategoryName,
    string GroupName,
    decimal CategoryTotal,
    decimal GroupTotal
    );