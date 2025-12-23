using BhaktiHub.Domain.Common;

namespace BhaktiHub.Domain.Entities;

public class MandirGallery : BaseEntity
{
    public Guid GalleryId { get; set; }
    public Guid MandirId { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public Guid? UploadedBy { get; set; }
    public DateTime UploadedAt { get; set; }

    // Navigation properties
    public virtual Mandir Mandir { get; set; } = null!;
}

