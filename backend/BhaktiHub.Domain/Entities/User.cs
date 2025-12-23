using BhaktiHub.Domain.Common;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Domain.Entities;

public class User : BaseEntity
{
    public Guid UserId { get; set; }
    public string PhoneNumber { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string? ProfileImageUrl { get; set; }
    public Language PreferredLanguage { get; set; } = Language.English;
    public decimal? LocationLatitude { get; set; }
    public decimal? LocationLongitude { get; set; }
    public bool IsLocationPermissionGranted { get; set; }
    public DateTime? LastLoginAt { get; set; }
    public bool IsActive { get; set; } = true;
    public UserRole Role { get; set; } = UserRole.User;

    // Navigation properties
    public virtual ICollection<Donation> Donations { get; set; } = new List<Donation>();
    public virtual ICollection<ShortVideo> Videos { get; set; } = new List<ShortVideo>();
    public virtual ICollection<VideoLike> VideoLikes { get; set; } = new List<VideoLike>();
    public virtual ICollection<VideoComment> VideoComments { get; set; } = new List<VideoComment>();
    public virtual ICollection<MandirAdmin> MandirAdmins { get; set; } = new List<MandirAdmin>();
    public virtual SuperAdmin? SuperAdmin { get; set; }
}

