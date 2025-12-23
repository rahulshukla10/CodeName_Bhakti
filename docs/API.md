# Bhakti Hub API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.bhaktihub.com/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### POST /api/auth/send-otp
Send OTP to phone number.

**Request:**
```json
{
  "phoneNumber": "9876543210"
}
```

**Response:**
```json
{
  "otpSent": true,
  "expiresIn": 300
}
```

#### POST /api/auth/verify-otp
Verify OTP and get authentication token.

**Request:**
```json
{
  "phoneNumber": "9876543210",
  "otp": "123456",
  "fullName": "John Doe" // Optional
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "refreshToken": "refresh_token_here",
  "user": {
    "id": "guid",
    "phoneNumber": "9876543210",
    "fullName": "John Doe"
  }
}
```

### Mandirs

#### GET /api/mandirs/nearby
Get nearby mandirs based on location.

**Query Parameters:**
- `latitude` (decimal, required)
- `longitude` (decimal, required)
- `radiusKm` (double, optional, default: 10)
- `pageSize` (int, optional, default: 20)
- `page` (int, optional, default: 1)

**Response:**
```json
{
  "data": [
    {
      "id": "guid",
      "name": "Mandir Name",
      "address": "Address",
      "city": "City",
      "latitude": 28.6139,
      "longitude": 77.2090,
      "distanceKm": 2.5
    }
  ],
  "total": 10,
  "hasMore": false
}
```

#### GET /api/mandirs/{mandirId}
Get mandir details.

**Response:**
```json
{
  "id": "guid",
  "name": "Mandir Name",
  "description": "Description",
  "events": [...],
  "gallery": [...]
}
```

### Events

#### GET /api/events/nearby
Get nearby events.

**Query Parameters:**
- `latitude` (decimal, required)
- `longitude` (decimal, required)
- `radiusKm` (double, optional)
- `eventTypes` (string, optional, comma-separated)
- `startDate` (datetime, optional)

### Donations

#### POST /api/donations/initiate
Initiate a donation payment.

**Request:**
```json
{
  "mandirId": "guid", // Optional
  "eventId": "guid", // Optional
  "amount": 1000,
  "donorName": "John Doe",
  "isAnonymous": false,
  "gotra": "Gotra",
  "prayer": "Prayer text"
}
```

**Response:**
```json
{
  "orderId": "order_id",
  "amount": 1000,
  "paymentGatewayUrl": "https://razorpay.com/payment/..."
}
```

### Short Videos

#### GET /api/videos/feed
Get video feed.

**Query Parameters:**
- `page` (int, optional)
- `pageSize` (int, optional)
- `mandirId` (guid, optional)

#### POST /api/videos/upload
Upload a short video.

**Request:** Multipart form data
- `video` (file, required)
- `mandirId` (guid, required)
- `eventId` (guid, optional)
- `caption` (string, required, max 300 chars)
- `hashtags` (array, optional)

### Admin

All admin endpoints require `MandirAdmin` role.

#### GET /api/admin/dashboard
Get admin dashboard statistics.

**Response:**
```json
{
  "totalDonations": 100000,
  "upcomingEvents": 5,
  "pendingVideos": 3,
  "activeDevotees": 150
}
```

### Super Admin

All super admin endpoints require `SuperAdmin` role.

#### POST /api/superadmin/mandirs
Create a new mandir.

#### POST /api/superadmin/mandirs/{mandirId}/assign-admin
Assign admin to mandir(s).

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": {}
  }
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

