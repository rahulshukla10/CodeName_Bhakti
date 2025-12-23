using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Application.DTOs;

public class UserDto
{
    public Guid Id { get; set; }
    public string PhoneNumber { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string? ProfileImageUrl { get; set; }
    public Language PreferredLanguage { get; set; }
    public decimal? LocationLatitude { get; set; }
    public decimal? LocationLongitude { get; set; }
    public bool IsLocationPermissionGranted { get; set; }
    public UserRole Role { get; set; }
}

