using BhaktiHub.Domain.Common;

namespace BhaktiHub.Domain.Entities;

public class VideoComment : BaseEntity
{
    public Guid CommentId { get; set; }
    public Guid VideoId { get; set; }
    public Guid UserId { get; set; }
    public string Comment { get; set; } = string.Empty; // max 500 chars

    // Navigation properties
    public virtual ShortVideo Video { get; set; } = null!;
    public virtual User User { get; set; } = null!;
}

