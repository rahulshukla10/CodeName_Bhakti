using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Application.DTOs;

public class MandirDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string State { get; set; } = string.Empty;
    public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }
    public string? ImageUrl { get; set; }
    public double? DistanceKm { get; set; }
}

public class MandirDetailDto : MandirDto
{
    public string Description { get; set; } = string.Empty;
    public string? PhoneNumber { get; set; }
    public string? Email { get; set; }
    public string? Website { get; set; }
    public Language PrimaryLanguage { get; set; }
    public List<Language> SupportedLanguages { get; set; } = new();
    public List<EventDto> UpcomingEvents { get; set; } = new();
    public List<GalleryImageDto> Gallery { get; set; } = new();
}

public class GalleryImageDto
{
    public Guid Id { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
}

