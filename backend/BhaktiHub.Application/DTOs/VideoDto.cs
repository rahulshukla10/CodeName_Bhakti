namespace BhaktiHub.Application.DTOs;

public class VideoFeedDto
{
    public Guid VideoId { get; set; }
    public Guid UserId { get; set; }
    public string UserName { get; set; } = string.Empty;
    public string? UserProfileImage { get; set; }
    public Guid MandirId { get; set; }
    public string MandirName { get; set; } = string.Empty;
    public Guid? EventId { get; set; }
    public string? EventTitle { get; set; }
    public string VideoUrl { get; set; } = string.Empty;
    public string ThumbnailUrl { get; set; } = string.Empty;
    public string Caption { get; set; } = string.Empty;
    public List<string> Hashtags { get; set; } = new();
    public int Duration { get; set; }
    public int LikesCount { get; set; }
    public int CommentsCount { get; set; }
    public int SharesCount { get; set; }
    public bool IsLiked { get; set; }
    public DateTime CreatedAt { get; set; }
}

