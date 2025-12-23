using MediatR;
using Microsoft.Extensions.Logging;

namespace BhaktiHub.Application.Commands.Auth;

public class SendOtpCommandHandler : IRequestHandler<SendOtpCommand, SendOtpResponse>
{
    private readonly ILogger<SendOtpCommandHandler> _logger;

    public SendOtpCommandHandler(ILogger<SendOtpCommandHandler> logger)
    {
        _logger = logger;
    }

    public async Task<SendOtpResponse> Handle(SendOtpCommand request, CancellationToken cancellationToken)
    {
        // TODO: Implement actual OTP sending logic (Twilio, AWS SNS, etc.)
        _logger.LogInformation("Sending OTP to phone number: {PhoneNumber}", request.PhoneNumber);

        // For now, just simulate OTP sending
        // In production, you would:
        // 1. Generate a random 6-digit OTP
        // 2. Store it in Redis/Database with expiration
        // 3. Send it via SMS service
        
        var otp = new Random().Next(100000, 999999).ToString();
        _logger.LogInformation("Generated OTP: {OTP} (This should be sent via SMS)", otp);

        await Task.CompletedTask;

        return new SendOtpResponse
        {
            OtpSent = true,
            ExpiresIn = 300 // 5 minutes
        };
    }
}
