using BhaktiHub.Domain.Common;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Domain.Entities;

public class Donation : BaseEntity
{
    public Guid DonationId { get; set; }
    public Guid UserId { get; set; }
    public Guid? MandirId { get; set; }
    public Guid? EventId { get; set; }
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "INR";
    public PaymentGateway PaymentGateway { get; set; }
    public string TransactionId { get; set; } = string.Empty;
    public PaymentMethod PaymentMethod { get; set; }
    public DonationStatus Status { get; set; } = DonationStatus.Pending;
    public string? DonorName { get; set; }
    public bool IsAnonymous { get; set; }
    public string? Gotra { get; set; }
    public string? Prayer { get; set; }
    public DateTime? TransactionAt { get; set; }
    public string? WebhookData { get; set; } // JSON raw gateway response

    // Navigation properties
    public virtual User User { get; set; } = null!;
    public virtual Mandir? Mandir { get; set; }
    public virtual Event? Event { get; set; }
    public virtual DonationReceipt? Receipt { get; set; }
}

