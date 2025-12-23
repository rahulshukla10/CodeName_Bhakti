using BhaktiHub.Domain.Common;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Domain.Entities;

public class Mandir : BaseEntity
{
    public Guid MandirId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public string ZipCode { get; set; } = string.Empty;
    public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }
    public string Description { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public string? PhoneNumber { get; set; }
    public string? Email { get; set; }
    public string? Website { get; set; }
    public Language PrimaryLanguage { get; set; } = Language.English;
    public List<Language> SupportedLanguages { get; set; } = new();
    public bool IsActive { get; set; } = true;

    // Navigation properties
    public virtual ICollection<Event> Events { get; set; } = new List<Event>();
    public virtual ICollection<MandirGallery> Gallery { get; set; } = new List<MandirGallery>();
    public virtual ICollection<Donation> Donations { get; set; } = new List<Donation>();
    public virtual ICollection<ShortVideo> Videos { get; set; } = new List<ShortVideo>();
    public virtual ICollection<MandirAdmin> Admins { get; set; } = new List<MandirAdmin>();
}

