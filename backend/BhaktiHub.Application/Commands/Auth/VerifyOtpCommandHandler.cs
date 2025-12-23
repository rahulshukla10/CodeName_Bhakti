using MediatR;
using Microsoft.Extensions.Logging;
using BhaktiHub.Application.DTOs;
using BhaktiHub.Domain.Enums;

namespace BhaktiHub.Application.Commands.Auth;

public class VerifyOtpCommandHandler : IRequestHandler<VerifyOtpCommand, VerifyOtpResponse>
{
    private readonly ILogger<VerifyOtpCommandHandler> _logger;

    public VerifyOtpCommandHandler(ILogger<VerifyOtpCommandHandler> logger)
    {
        _logger = logger;
    }

    public async Task<VerifyOtpResponse> Handle(VerifyOtpCommand request, CancellationToken cancellationToken)
    {
        // TODO: Implement actual OTP verification logic
        _logger.LogInformation("Verifying OTP for phone number: {PhoneNumber}", request.PhoneNumber);

        // For now, accept any 6-digit OTP for testing
        // In production, you would:
        // 1. Retrieve stored OTP from Redis/Database
        // 2. Compare with provided OTP
        // 3. Check expiration
        // 4. Create or update user record
        // 5. Generate JWT token

        await Task.CompletedTask;

        // Mock JWT token for testing
        var token = "mock-jwt-token-" + Guid.NewGuid().ToString();

        return new VerifyOtpResponse
        {
            Token = token,
            RefreshToken = "mock-refresh-token-" + Guid.NewGuid().ToString(),
            User = new UserDto
            {
                Id = Guid.NewGuid(),
                PhoneNumber = request.PhoneNumber,
                FullName = request.FullName ?? "User",
                PreferredLanguage = Language.English,
                Role = UserRole.User
            }
        };
    }
}
