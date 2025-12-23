using BhaktiHub.Domain.Common;

namespace BhaktiHub.Domain.Entities;

public class MandirAdmin : BaseEntity
{
    public Guid AdminId { get; set; }
    public Guid UserId { get; set; }
    public Guid MandirId { get; set; }
    public DateTime AssignedAt { get; set; }
    public Guid? AssignedBy { get; set; }
    public bool IsActive { get; set; } = true;

    // Navigation properties
    public virtual User User { get; set; } = null!;
    public virtual Mandir Mandir { get; set; } = null!;
}

