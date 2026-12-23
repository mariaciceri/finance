using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class Profile
{
    public int Id { get; set; }
    [MaxLength(50)]
    public string Name { get; set; } = "To be determine";
}