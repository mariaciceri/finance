using System.ComponentModel.DataAnnotations;

namespace Finances.Api.Models;

public class Category
{
    public int Id { get; set; }
    [MaxLength(50)]
    public required string Name { get; set; }
    public int GroupId { get; set; }
    public CategoryGroup? Group { get; set; }
}