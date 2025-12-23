using BhaktiHub.Domain.Common;

namespace BhaktiHub.Domain.Entities;

public class DonationReceipt : BaseEntity
{
    public Guid ReceiptId { get; set; }
    public Guid DonationId { get; set; }
    public string ReceiptUrl { get; set; } = string.Empty;
    public DateTime GeneratedAt { get; set; }

    // Navigation properties
    public virtual Donation Donation { get; set; } = null!;
}

