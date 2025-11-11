# JustWindows - API Documentation

Complete API reference for JustWindows platform.

## Base URL

```
http://localhost:3000/api
```

Production:
```
https://your-domain.com/api
```

## Authentication

Most endpoints require authentication via JWT token in cookies or Authorization header.

### Headers

```
Authorization: Bearer <access_token>
Content-Type: application/json
```

### Cookies

```
access_token: <jwt_token>
refresh_token: <jwt_token>
```

---

## Authentication Endpoints

### Register User

Create a new user account.

**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123",
  "displayName": "John Doe"
}
```

**Response:** `201 Created`
```json
{
  "user": {
    "id": "1",
    "email": "user@example.com",
    "displayName": "John Doe",
    "role": "USER",
    "createdAt": "2024-11-01T00:00:00.000Z"
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

**Errors:**
- `400` - Validation error
- `409` - User already exists

---

### Login

Authenticate a user.

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": "1",
    "email": "user@example.com",
    "displayName": "John Doe",
    "role": "USER",
    "isEmailVerified": false,
    "profile": {
      "userId": "1",
      "avatarPath": null,
      "bio": null
    }
  },
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

**Errors:**
- `401` - Invalid credentials
- `403` - Account is banned

---

### Logout

Logout the current user.

**Endpoint:** `POST /auth/logout`

**Response:** `200 OK`
```json
{
  "success": true
}
```

---

### Get Current User

Get the authenticated user's information.

**Endpoint:** `GET /auth/me`

**Authentication:** Required

**Response:** `200 OK`
```json
{
  "id": "1",
  "email": "user@example.com",
  "displayName": "John Doe",
  "role": "USER",
  "isEmailVerified": false,
  "profile": {
    "userId": "1",
    "avatarPath": null,
    "deviceInfo": null,
    "bio": null,
    "website": null,
    "location": null,
    "lastSeenAt": "2024-11-01T00:00:00.000Z"
  }
}
```

**Errors:**
- `401` - Unauthorized

---

## Items Endpoints

### List Items

Get a paginated list of items with optional filters.

**Endpoint:** `GET /items`

**Query Parameters:**
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| page | number | Page number | 1 |
| limit | number | Items per page (1-100) | 24 |
| os | string | Operating system filter | - |
| type | string | Item type filter | - |
| architecture | string | Architecture filter | - |
| license | string | License filter | - |
| categoryId | number | Category filter | - |
| sort | string | Sort order | popular |
| search | string | Search query | - |
| lang | string | Language code | ru |

**OS Values:** `WINDOWS`, `MACOS`, `LINUX`, `CROSS_PLATFORM`

**Type Values:** `PROGRAM`, `BUILD`

**Architecture Values:** `X64`, `X86`, `ARM64`, `UNIVERSAL`

**License Values:** `FREE`, `OPENSOURCE`, `TRIAL`, `COMMERCIAL`, `UNKNOWN`

**Sort Values:** `popular`, `new`, `rating`, `downloads`

**Example Request:**
```
GET /items?os=WINDOWS&type=PROGRAM&sort=new&page=1&lang=en
```

**Response:** `200 OK`
```json
{
  "items": [
    {
      "id": "1",
      "type": "PROGRAM",
      "slug": "adobe-photoshop-2024",
      "os": "WINDOWS",
      "architecture": "X64",
      "license": "COMMERCIAL",
      "categoryId": 1,
      "createdBy": "1",
      "publishedAt": "2024-11-01T00:00:00.000Z",
      "isPublished": true,
      "isFeatured": true,
      "isVerified": true,
      "downloads": 15420,
      "views": 45120,
      "rating": 4.8,
      "ratingCount": 234,
      "translation": {
        "title": "Adobe Photoshop 2024",
        "shortDesc": "Professional image editing software",
        "description": "Full description...",
        "metaTitle": "Adobe Photoshop 2024 - Download",
        "metaDescription": "Download Adobe Photoshop 2024..."
      },
      "category": {
        "id": 1,
        "slug": "graphics",
        "translations": [
          {
            "title": "Graphics & Design"
          }
        ]
      },
      "tags": [
        {
          "tag": {
            "id": 1,
            "slug": "photo-editing",
            "translations": [
              {
                "title": "Photo Editing"
              }
            ]
          }
        }
      ],
      "latestVersion": {
        "version": "25.0.0",
        "releaseDate": "2024-10-15"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 24,
    "total": 150,
    "totalPages": 7
  }
}
```

---

### Get Item by Slug

Get detailed information about a specific item.

**Endpoint:** `GET /items/:slug`

**Query Parameters:**
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| lang | string | Language code | ru |

**Example Request:**
```
GET /items/adobe-photoshop-2024?lang=en
```

**Response:** `200 OK`
```json
{
  "id": "1",
  "type": "PROGRAM",
  "slug": "adobe-photoshop-2024",
  "os": "WINDOWS",
  "architecture": "X64",
  "license": "COMMERCIAL",
  "categoryId": 1,
  "createdBy": "1",
  "publishedAt": "2024-11-01T00:00:00.000Z",
  "isPublished": true,
  "isFeatured": true,
  "isVerified": true,
  "downloads": 15420,
  "views": 45121,
  "rating": 4.8,
  "ratingCount": 234,
  "translation": {
    "title": "Adobe Photoshop 2024",
    "shortDesc": "Professional image editing software",
    "description": "Full description in HTML/Markdown...",
    "changelog": "Version history...",
    "systemRequirements": "Windows 10 or later...",
    "metaTitle": "Adobe Photoshop 2024 - Download",
    "metaDescription": "Download Adobe Photoshop 2024..."
  },
  "category": {
    "id": 1,
    "slug": "graphics",
    "translations": [
      {
        "title": "Graphics & Design"
      }
    ]
  },
  "tags": [
    {
      "tag": {
        "id": 1,
        "slug": "photo-editing",
        "translations": [
          {
            "title": "Photo Editing"
          }
        ]
      }
    }
  ],
  "versions": [
    {
      "id": "1",
      "version": "25.0.0",
      "buildNumber": "25.0.0.37",
      "releaseDate": "2024-10-15",
      "minOsVersion": "Windows 10",
      "files": [
        {
          "id": "1",
          "fileName": "Photoshop_2024_Setup.exe",
          "fileSize": 2147483648,
          "extension": "exe",
          "mimeType": "application/x-msdownload",
          "checksumSha256": "abc123...",
          "downloadCount": 15420,
          "isActive": true
        }
      ]
    }
  ],
  "screenshots": [
    {
      "id": "1",
      "imagePath": "/uploads/screenshots/photo1.jpg",
      "caption": "Main interface",
      "sort": 0
    }
  ],
  "creator": {
    "id": "1",
    "displayName": "Admin",
    "role": "ADMIN",
    "profile": {
      "avatarPath": null
    }
  }
}
```

**Errors:**
- `404` - Item not found

---

## Admin Endpoints

All admin endpoints require authentication with ADMIN or MODERATOR role.

### Get Dashboard Stats

Get statistics for the admin dashboard.

**Endpoint:** `GET /admin/stats`

**Authentication:** Admin/Moderator required

**Response:** `200 OK`
```json
{
  "totalItems": 150,
  "weekDownloads": 5420,
  "newUsers": 42,
  "pendingComments": 8
}
```

**Errors:**
- `401` - Unauthorized
- `403` - Forbidden (not admin/moderator)

---

## Download Endpoint

### Download File

Download a file with logging.

**Endpoint:** `GET /download/:fileId`

**Example Request:**
```
GET /download/1
```

**Response:**
- `200 OK` - File download starts
- Content-Type: application/octet-stream
- Content-Disposition: attachment; filename="..."

**Errors:**
- `404` - File not found
- `403` - Forbidden (inactive file or no access)

---

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "statusCode": 400,
  "message": "Validation error",
  "data": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### Common HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Validation error |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |

---

## Rate Limiting

Rate limiting is implemented for sensitive endpoints:

| Endpoint | Limit |
|----------|-------|
| /auth/login | 5 requests per 15 minutes |
| /auth/register | 3 requests per hour |
| /comments | 10 requests per 10 minutes |
| /download/:fileId | 20 requests per minute |

When rate limited, you'll receive:
```json
{
  "statusCode": 429,
  "message": "Too many requests, please try again later"
}
```

---

## Pagination

Paginated endpoints return data in this format:

```json
{
  "items": [...],
  "pagination": {
    "page": 1,
    "limit": 24,
    "total": 150,
    "totalPages": 7
  }
}
```

To navigate pages:
```
GET /items?page=2&limit=24
```

---

## Filtering

Multiple filters can be combined:

```
GET /items?os=WINDOWS&type=PROGRAM&architecture=X64&license=FREE
```

---

## Sorting

Available sort options:

- `popular` - By featured status and downloads (default)
- `new` - By publication date (newest first)
- `rating` - By rating (highest first)
- `downloads` - By download count (most first)

```
GET /items?sort=new
```

---

## Search

Full-text search across item titles, descriptions:

```
GET /items?search=photoshop
```

Search can be combined with filters:
```
GET /items?search=adobe&os=WINDOWS&sort=rating
```

---

## Multilingual Content

Specify language with the `lang` parameter:

```
GET /items?lang=en
GET /items/adobe-photoshop-2024?lang=ru
```

Supported languages:
- `ru` - Russian (default)
- `en` - English
- `uk` - Ukrainian
- `pl` - Polish

---

## WebSocket Events (Planned)

Future real-time features:

```javascript
// Connect to WebSocket
const socket = io('http://localhost:3001')

// Listen for new comments
socket.on('comment:new', (comment) => {
  console.log('New comment:', comment)
})

// Listen for item updates
socket.on('item:updated', (item) => {
  console.log('Item updated:', item)
})
```

---

## SDK / Client Libraries (Planned)

Official client libraries:

- JavaScript/TypeScript
- Python
- PHP
- Go

Example usage:
```typescript
import { JustWindowsClient } from '@justwindows/client'

const client = new JustWindowsClient({
  apiKey: 'your-api-key'
})

const items = await client.items.list({
  os: 'WINDOWS',
  sort: 'popular'
})
```

---

## API Changelog

### Version 1.0.0 (Current)

- Initial API release
- Authentication endpoints
- Items CRUD
- Admin dashboard
- Download tracking

### Upcoming

- Comments endpoints
- Ratings endpoints
- User profile updates
- File upload endpoint
- Category/Tag management
- Advanced search
- API keys for third-party access

---

## Support

For API issues or questions:
- 📧 Email: api@justwindows.com
- 📖 Documentation: See this file
- 🐛 Issues: GitHub Issues

---

**Last Updated:** 2024-11-XX
**API Version:** 1.0.0
