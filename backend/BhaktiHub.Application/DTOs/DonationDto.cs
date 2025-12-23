using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Application.DTOs;

public class DonationDto
{
    public Guid Id { get; set; }
    public Guid? MandirId { get; set; }
    public string? MandirName { get; set; }
    public Guid? EventId { get; set; }
    public string? EventTitle { get; set; }
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "INR";
    public PaymentMethod PaymentMethod { get; set; }
    public DonationStatus Status { get; set; }
    public string? DonorName { get; set; }
    public bool IsAnonymous { get; set; }
    public DateTime? TransactionAt { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class DonationHistoryDto : DonationDto
{
    public string? Prayer { get; set; }
    public string? ReceiptUrl { get; set; }
}

