# API Documentation

## Base URL

\`\`\`
http://localhost:3000/api
\`\`\`

## Authentication

For development, pass user ID via header:
\`\`\`
x-user-id: your-user-id
\`\`\`

In production, use JWT or session-based auth.

---

## Endpoints

### Address Management

#### GET /user/addresses

Get all saved addresses for the user.

**Request:**
\`\`\`bash
curl http://localhost:3000/api/user/addresses \
  -H "x-user-id: user-123"
\`\`\`

**Response:**
\`\`\`json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "userId": "user-123",
    "label": "HOME",
    "fullAddress": "123 Main Street, Hyderabad 500001",
    "houseNumber": "123",
    "landmark": "Near Central Park",
    "cityId": "hyd",
    "cityName": "Hyderabad",
    "pincode": "500001",
    "latitude": 17.3850,
    "longitude": 78.4867,
    "isDefault": true,
    "isDeleted": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
\`\`\`

**Status Codes:**
- `200` - Success
- `500` - Server error

---

#### POST /user/addresses

Create a new address.

**Request:**
\`\`\`bash
curl -X POST http://localhost:3000/api/user/addresses \
  -H "Content-Type: application/json" \
  -H "x-user-id: user-123" \
  -d '{
    "fullAddress": "456 Oak Avenue, Bengaluru 560001",
    "houseNumber": "456",
    "landmark": "Near Tech Park",
    "label": "WORK",
    "cityId": "blr",
    "cityName": "Bengaluru",
    "pincode": "560001",
    "latitude": 12.9716,
    "longitude": 77.5946
  }'
\`\`\`

**Request Body Schema:**
\`\`\`typescript
{
  fullAddress: string;        // Min 5 chars
  houseNumber: string;        // Required
  landmark?: string;          // Optional
  label: "HOME" | "WORK" | "OTHER" | "CUSTOM";
  cityId: string;             // Required
  cityName: string;           // Required
  pincode: string;            // Must be 6 digits
  latitude: number;
  longitude: number;
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": "507f1f77bcf86cd799439012",
  "userId": "user-123",
  "label": "WORK",
  "fullAddress": "456 Oak Avenue, Bengaluru 560001",
  "houseNumber": "456",
  "landmark": "Near Tech Park",
  "cityId": "blr",
  "cityName": "Bengaluru",
  "pincode": "560001",
  "latitude": 12.9716,
  "longitude": 77.5946,
  "isDefault": false,
  "isDeleted": false,
  "createdAt": "2024-01-15T11:00:00Z",
  "updatedAt": "2024-01-15T11:00:00Z"
}
\`\`\`

**Status Codes:**
- `201` - Created
- `400` - Invalid data
- `500` - Server error

---

#### PUT /user/addresses/:id

Update an existing address.

**Request:**
\`\`\`bash
curl -X PUT http://localhost:3000/api/user/addresses/507f1f77bcf86cd799439012 \
  -H "Content-Type: application/json" \
  -H "x-user-id: user-123" \
  -d '{
    "fullAddress": "456 Oak Avenue, Bengaluru 560002",
    "houseNumber": "456/B",
    "landmark": "Near Tech Park, Building A",
    "label": "WORK",
    "cityId": "blr",
    "cityName": "Bengaluru",
    "pincode": "560002",
    "latitude": 12.9720,
    "longitude": 77.5950
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "id": "507f1f77bcf86cd799439012",
  "userId": "user-123",
  "label": "WORK",
  "fullAddress": "456 Oak Avenue, Bengaluru 560002",
  "houseNumber": "456/B",
  "landmark": "Near Tech Park, Building A",
  "cityId": "blr",
  "cityName": "Bengaluru",
  "pincode": "560002",
  "latitude": 12.9720,
  "longitude": 77.5950,
  "isDefault": false,
  "isDeleted": false,
  "createdAt": "2024-01-15T11:00:00Z",
  "updatedAt": "2024-01-15T11:15:00Z"
}
\`\`\`

**Status Codes:**
- `200` - Success
- `400` - Invalid data
- `404` - Address not found
- `500` - Server error

---

#### DELETE /user/addresses/:id

Soft delete an address (marks as deleted, doesn't remove).

**Request:**
\`\`\`bash
curl -X DELETE http://localhost:3000/api/user/addresses/507f1f77bcf86cd799439012 \
  -H "x-user-id: user-123"
\`\`\`

**Response:**
\`\`\`json
{
  "success": true
}
\`\`\`

**Status Codes:**
- `200` - Success
- `404` - Address not found
- `500` - Server error

---

#### PUT /user/addresses/:id/default

Set an address as the default address.

**Request:**
\`\`\`bash
curl -X PUT http://localhost:3000/api/user/addresses/507f1f77bcf86cd799439012/default \
  -H "x-user-id: user-123"
\`\`\`

**Response:**
\`\`\`json
{
  "id": "507f1f77bcf86cd799439012",
  "userId": "user-123",
  "label": "WORK",
  "fullAddress": "456 Oak Avenue, Bengaluru 560002",
  "houseNumber": "456/B",
  "landmark": "Near Tech Park, Building A",
  "cityId": "blr",
  "cityName": "Bengaluru",
  "pincode": "560002",
  "latitude": 12.9720,
  "longitude": 77.5950,
  "isDefault": true,
  "isDeleted": false,
  "createdAt": "2024-01-15T11:00:00Z",
  "updatedAt": "2024-01-15T11:20:00Z"
}
\`\`\`

**Note:** This will automatically set all other addresses to `isDefault: false`.

**Status Codes:**
- `200` - Success
- `404` - Address not found
- `500` - Server error

---

### Geocoding

#### POST /geocode/reverse

Reverse geocode coordinates to get address, pincode, and city.

**Request:**
\`\`\`bash
curl -X POST http://localhost:3000/api/geocode/reverse \
  -H "Content-Type: application/json" \
  -d '{
    "latitude": 17.3850,
    "longitude": 78.4867
  }'
\`\`\`

**Response:**
\`\`\`json
{
  "formattedAddress": "123 Main Street, Hyderabad, Telangana 500001, India",
  "pincode": "500001",
  "cityId": "hyd",
  "cityName": "Hyderabad"
}
\`\`\`

**Status Codes:**
- `200` - Success
- `400` - Invalid coordinates
- `500` - Server error

**Note:** Uses Google Geocoding API if available, otherwise returns fallback values.

---

### Health Check

#### GET /health

Health check endpoint to verify API and database connectivity.

**Request:**
\`\`\`bash
curl http://localhost:3000/api/health
\`\`\`

**Response:**
\`\`\`json
{
  "status": "ok",
  "timestamp": "2024-01-15T12:00:00Z",
  "database": "connected"
}
\`\`\`

**Status Codes:**
- `200` - Healthy
- `500` - Database connection error

---

## Error Responses

All errors follow this format:

\`\`\`json
{
  "error": "Error message",
  "details": {}  // Additional validation details if applicable
}
\`\`\`

**Examples:**

Invalid pincode:
\`\`\`json
{
  "error": "Invalid address data",
  "details": {
    "issues": [
      {
        "code": "invalid_string",
        "message": "Pincode must be exactly 6 digits",
        "path": ["pincode"]
      }
    ]
  }
}
\`\`\`

Address not found:
\`\`\`json
{
  "error": "Address not found"
}
\`\`\`

---

## Rate Limiting

For production, implement rate limiting. Recommended:
- 100 requests per minute per user
- 1000 requests per hour per IP

---

## CORS Headers

Configure CORS for your domain:

\`\`\`typescript
const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'https://yourdomain.com',
];

// In your middleware or API routes
const origin = req.headers.get('origin');
if (ALLOWED_ORIGINS.includes(origin || '')) {
  response.headers.set('Access-Control-Allow-Origin', origin);
}
\`\`\`

---

## Pagination (Future Enhancement)

To add pagination to address list:

\`\`\`typescript
// GET /user/addresses?page=1&limit=10
GET /user/addresses?page=1&limit=10

Response:
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
\`\`\`

---

## Webhook Support (Future Enhancement)

Trigger webhooks on address changes:

\`\`\`typescript
// Webhook events:
// - address.created
// - address.updated
// - address.deleted
// - address.default_set

// Example payload:
{
  "event": "address.created",
  "timestamp": "2024-01-15T12:00:00Z",
  "data": { /* address object */ }
}
\`\`\`

---

**API Version:** v1
**Last Updated:** December 2024
**Status:** Stable
