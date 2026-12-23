namespace Finances.Api.Models;

public class MonthlyProfile
{
    public int Id { get; set; }
    public required string AppUserId { get; set; }
    public AppUser? AppUser { get; set; }
    public int ProfileId { get; set; }
    public Profile? Profile { get; set; }
    public DateOnly Month { get; set; }
}