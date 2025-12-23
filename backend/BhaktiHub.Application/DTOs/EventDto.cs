using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Application.DTOs;

public class EventDto
{
    public Guid Id { get; set; }
    public Guid MandirId { get; set; }
    public string MandirName { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public EventType EventType { get; set; }
    public string Description { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public DateTime StartDateTime { get; set; }
    public DateTime EndDateTime { get; set; }
    public decimal? Latitude { get; set; }
    public decimal? Longitude { get; set; }
    public double? DistanceKm { get; set; }
}

public class EventDetailDto : EventDto
{
    public List<Language> Languages { get; set; } = new();
    public int? ExpectedCrowd { get; set; }
    public EventFacilitiesDto? Facilities { get; set; }
    public bool IsRecurring { get; set; }
    public List<VideoFeedDto> Videos { get; set; } = new();
}

public class EventFacilitiesDto
{
    public bool HasParking { get; set; }
    public bool HasPrasad { get; set; }
    public bool HasSeating { get; set; }
}

