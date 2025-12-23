using MediatR;

namespace BhaktiHub.Application.Commands.Auth;

public class SendOtpCommand : IRequest<SendOtpResponse>
{
    public string PhoneNumber { get; set; } = string.Empty;
}

public class SendOtpResponse
{
    public bool OtpSent { get; set; }
    public int ExpiresIn { get; set; }
}

