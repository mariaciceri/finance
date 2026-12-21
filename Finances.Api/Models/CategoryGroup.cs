using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class CategoryGroup
{
    public int Id { get; set; }
    [MaxLength(50)]
    public required string Name { get; set; }
    public List<Category> Categories { get; set; } = [];
}