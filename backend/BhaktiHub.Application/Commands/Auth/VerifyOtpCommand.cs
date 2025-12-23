using BhaktiHub.Application.DTOs;
using MediatR;

namespace BhaktiHub.Application.Commands.Auth;

public class VerifyOtpCommand : IRequest<VerifyOtpResponse>
{
    public string PhoneNumber { get; set; } = string.Empty;
    public string Otp { get; set; } = string.Empty;
    public string? FullName { get; set; }
}

public class VerifyOtpResponse
{
    public string Token { get; set; } = string.Empty;
    public string RefreshToken { get; set; } = string.Empty;
    public UserDto User { get; set; } = null!;
}

