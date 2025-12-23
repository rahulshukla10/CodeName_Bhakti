using BhaktiHub.Domain.Common;

namespace BhaktiHub.Domain.Entities;

public class VideoLike : BaseEntity
{
    public Guid LikeId { get; set; }
    public Guid VideoId { get; set; }
    public Guid UserId { get; set; }
    public DateTime LikedAt { get; set; }

    // Navigation properties
    public virtual ShortVideo Video { get; set; } = null!;
    public virtual User User { get; set; } = null!;
}

