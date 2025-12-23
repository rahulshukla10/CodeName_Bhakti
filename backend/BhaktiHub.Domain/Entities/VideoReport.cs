using BhaktiHub.Domain.Common;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Domain.Entities;

public class VideoReport : BaseEntity
{
    public Guid ReportId { get; set; }
    public Guid VideoId { get; set; }
    public Guid UserId { get; set; }
    public ReportReason Reason { get; set; }
    public string? Description { get; set; }
    public DateTime ReportedAt { get; set; }
    public DateTime? ReviewedAt { get; set; }
    public Guid? ReviewedBy { get; set; }
    public ReportAction Action { get; set; } = ReportAction.None;

    // Navigation properties
    public virtual ShortVideo Video { get; set; } = null!;
    public virtual User User { get; set; } = null!;
}

