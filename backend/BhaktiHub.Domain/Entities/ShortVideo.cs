using BhaktiHub.Domain.Common;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Domain.Entities;

public class ShortVideo : BaseEntity
{
    public Guid VideoId { get; set; }
    public Guid UserId { get; set; }
    public Guid MandirId { get; set; }
    public Guid? EventId { get; set; }
    public string VideoUrl { get; set; } = string.Empty; // Cloudinary URL
    public string ThumbnailUrl { get; set; } = string.Empty;
    public string Caption { get; set; } = string.Empty; // max 300 chars
    public List<string> Hashtags { get; set; } = new();
    public int Duration { get; set; } // seconds
    public VideoStatus Status { get; set; } = VideoStatus.Pending;
    public Guid? ApprovedBy { get; set; }
    public string? RejectionReason { get; set; }
    public bool IsAllowedToShare { get; set; } = true;
    public int LikesCount { get; set; } = 0;
    public int CommentsCount { get; set; } = 0;
    public int SharesCount { get; set; } = 0;
    public DateTime? FlaggedAt { get; set; }

    // Navigation properties
    public virtual User User { get; set; } = null!;
    public virtual Mandir Mandir { get; set; } = null!;
    public virtual Event? Event { get; set; }
    public virtual ICollection<VideoLike> Likes { get; set; } = new List<VideoLike>();
    public virtual ICollection<VideoComment> Comments { get; set; } = new List<VideoComment>();
    public virtual ICollection<VideoReport> Reports { get; set; } = new List<VideoReport>();
}

