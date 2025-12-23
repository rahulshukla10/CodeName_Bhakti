using BhaktiHub.Domain.Common;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Domain.Entities;

public class Event : BaseEntity
{
    public Guid EventId { get; set; }
    public Guid MandirId { get; set; }
    public string Title { get; set; } = string.Empty;
    public EventType EventType { get; set; }
    public string Description { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public DateTime StartDateTime { get; set; }
    public DateTime EndDateTime { get; set; }
    public decimal? Latitude { get; set; }
    public decimal? Longitude { get; set; }
    public List<Language> Languages { get; set; } = new();
    public int? ExpectedCrowd { get; set; }
    public EventFacilities? Facilities { get; set; }
    public bool IsRecurring { get; set; }
    public string? RecurrencePattern { get; set; } // RRULE format
    public Guid? CreatedBy { get; set; }
    public bool IsActive { get; set; } = true;

    // Navigation properties
    public virtual Mandir Mandir { get; set; } = null!;
    public virtual ICollection<Donation> Donations { get; set; } = new List<Donation>();
    public virtual ICollection<ShortVideo> Videos { get; set; } = new List<ShortVideo>();
}

public class EventFacilities
{
    public bool HasParking { get; set; }
    public bool HasPrasad { get; set; }
    public bool HasSeating { get; set; }
}

