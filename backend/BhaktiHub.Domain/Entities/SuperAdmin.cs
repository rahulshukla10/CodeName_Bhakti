using BhaktiHub.Domain.Common;

namespace BhaktiHub.Domain.Entities;

public class SuperAdmin : BaseEntity
{
    public Guid SuperAdminId { get; set; }
    public Guid UserId { get; set; }
    public Guid? CreatedBy { get; set; }

    // Navigation properties
    public virtual User User { get; set; } = null!;
}

