# Postman API Testing Guide

## Base URL
```
https://crowdfix-backend-software-engineering.onrender.com
```

---

## 📋 Table of Contents
1. [Health Check](#1-health-check)
2. [Authentication Routes](#2-authentication-routes)
3. [Issue Routes](#3-issue-routes)

---

## 1. Health Check

### GET - Check API Status
**Endpoint:** `GET /api/health`

**Headers:**
```
None required
```

**Request:**
- Method: `GET`
- URL: `https://crowdfix-backend-software-engineering.onrender.com/api/health`

**Expected Response (200 OK):**
```json
{
  "status": "OK",
  "message": "Crowdfix Local Issues API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## 2. Authentication Routes

### POST - Register New User
**Endpoint:** `POST /api/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Request Body (JSON):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

**Required Fields:**
- `name` (string, required)
- `email` (string, required, valid email)
- `password` (string, required, min 6 characters)
- `phone` (string, optional)

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1234567890abcdef12345",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Please provide a valid email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

---

### POST - Login User
**Endpoint:** `POST /api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Request Body (JSON):**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Required Fields:**
- `email` (string, required)
- `password` (string, required)

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65f1234567890abcdef12345",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### GET - Get Current User (Protected)
**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Request:**
- Method: `GET`
- URL: `https://crowdfix-backend-software-engineering.onrender.com/api/auth/me`
- Add token from login/register response to Authorization header

**Expected Response (200 OK):**
```json
{
  "success": true,
  "user": {
    "_id": "65f1234567890abcdef12345",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "role": "user",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

---

## 3. Issue Routes

### GET - Get All Issues
**Endpoint:** `GET /api/issues`

**Headers:**
```
None required
```

**Query Parameters (all optional):**
- `status` - Filter by status: `pending`, `in_progress`, `resolved`, `rejected`
- `category` - Filter by category: `potholes`, `streetlights`, `waste`, `water`, `sewage`, `roads`, `parks`, `graffiti`, `traffic`, `safety`, `other`
- `locality` - Filter by locality name
- `priority` - Filter by priority: `low`, `medium`, `high`, `urgent`
- `search` - Search in title and description
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

**Example Requests:**
```
GET /api/issues
GET /api/issues?status=pending&page=1&limit=10
GET /api/issues?category=potholes&status=pending
GET /api/issues?locality=Downtown&priority=high
GET /api/issues?search=pothole
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "total": 2,
  "page": 1,
  "pages": 1,
  "data": [
    {
      "_id": "65f1234567890abcdef12345",
      "title": "Pothole on Main Street",
      "description": "Large pothole causing vehicle damage",
      "category": "potholes",
      "status": "pending",
      "priority": "medium",
      "location": {
        "address": "123 Main Street",
        "latitude": 28.7041,
        "longitude": 77.1025,
        "locality": "Downtown",
        "city": "Delhi",
        "pinCode": "110001"
      },
      "images": [],
      "upvotes": 5,
      "reporter": {
        "_id": "65f1234567890abcdef12345",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "1234567890"
      },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### GET - Get Single Issue
**Endpoint:** `GET /api/issues/:id`

**Headers:**
```
None required
```

**Request:**
- Method: `GET`
- URL: `https://crowdfix-backend-software-engineering.onrender.com/api/issues/65f1234567890abcdef12345`
- Replace `65f1234567890abcdef12345` with actual issue ID

**Expected Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "65f1234567890abcdef12345",
    "title": "Pothole on Main Street",
    "description": "Large pothole causing vehicle damage",
    "category": "potholes",
    "status": "pending",
    "priority": "medium",
    "location": {
      "address": "123 Main Street",
      "latitude": 28.7041,
      "longitude": 77.1025,
      "locality": "Downtown",
      "city": "Delhi",
      "pinCode": "110001"
    },
    "images": [],
    "upvotes": 5,
    "reporter": {
      "_id": "65f1234567890abcdef12345",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890"
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Issue not found"
}
```

---

### POST - Report New Issue (Protected)
**Endpoint:** `POST /api/issues`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Request Body (JSON):**
```json
{
  "title": "Pothole on Main Street",
  "description": "Large pothole on Main Street causing vehicle damage. Located near the intersection with Oak Avenue.",
  "category": "potholes",
  "priority": "high",
  "location": {
    "address": "123 Main Street, Downtown",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "locality": "Downtown",
    "city": "Delhi",
    "pinCode": "110001"
  },
  "images": []
}
```

**Required Fields:**
- `title` (string, required)
- `description` (string, required)
- `category` (string, required) - Must be one of: `potholes`, `streetlights`, `waste`, `water`, `sewage`, `roads`, `parks`, `graffiti`, `traffic`, `safety`, `other`
- `location.address` (string, required)
- `location.latitude` (number, required)
- `location.longitude` (number, required)

**Optional Fields:**
- `priority` (string) - `low`, `medium`, `high`, `urgent` (default: `medium`)
- `location.locality` (string)
- `location.city` (string)
- `location.pinCode` (string)
- `images` (array of strings)

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Issue reported successfully",
  "data": {
    "_id": "65f1234567890abcdef12345",
    "title": "Pothole on Main Street",
    "description": "Large pothole on Main Street...",
    "category": "potholes",
    "status": "pending",
    "priority": "high",
    "location": {
      "address": "123 Main Street, Downtown",
      "latitude": 28.7041,
      "longitude": 77.1025,
      "locality": "Downtown",
      "city": "Delhi",
      "pinCode": "110001"
    },
    "images": [],
    "upvotes": 0,
    "reporter": {
      "_id": "65f1234567890abcdef12345",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890"
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Title is required",
      "param": "title",
      "location": "body"
    }
  ]
}
```

---

### PUT - Update Issue (Protected)
**Endpoint:** `PUT /api/issues/:id`

**Headers:**
```
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Note:**
- **Reporter** can only update: `title`, `description`, `images`
- **Admin** can update all fields including: `status`, `priority`, `adminNotes`, `assignedTo`

**Request Body (JSON) - For Reporter:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "images": ["https://example.com/image1.jpg"]
}
```

**Request Body (JSON) - For Admin:**
```json
{
  "status": "in_progress",
  "priority": "urgent",
  "adminNotes": "Assigned to maintenance team",
  "assignedTo": "65f1234567890abcdef12345"
}
```

**Required:**
- Replace `:id` with actual issue ID

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Issue updated successfully",
  "data": {
    "_id": "65f1234567890abcdef12345",
    "title": "Updated Title",
    "description": "Updated description",
    "status": "in_progress",
    "priority": "urgent",
    "adminNotes": "Assigned to maintenance team",
    ...
  }
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "Not authorized to update this issue"
}
```

---

### DELETE - Delete Issue (Protected)
**Endpoint:** `DELETE /api/issues/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Request:**
- Method: `DELETE`
- URL: `https://crowdfix-backend-software-engineering.onrender.com/api/issues/65f1234567890abcdef12345`
- Replace `65f1234567890abcdef12345` with actual issue ID

**Note:**
- Only the **reporter** who created the issue or an **admin** can delete it

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Issue deleted successfully"
}
```

**Error Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "Not authorized to delete this issue"
}
```

---

### GET - Get Issues by User
**Endpoint:** `GET /api/issues/user/:userId`

**Headers:**
```
None required
```

**Request:**
- Method: `GET`
- URL: `https://crowdfix-backend-software-engineering.onrender.com/api/issues/user/65f1234567890abcdef12345`
- Replace `65f1234567890abcdef12345` with actual user ID

**Expected Response (200 OK):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65f1234567890abcdef12345",
      "title": "Pothole on Main Street",
      "description": "...",
      ...
    }
  ]
}
```

---

### POST - Upvote Issue (Protected)
**Endpoint:** `POST /api/issues/:id/upvote`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

**Request:**
- Method: `POST`
- URL: `https://crowdfix-backend-software-engineering.onrender.com/api/issues/65f1234567890abcdef12345/upvote`
- Replace `65f1234567890abcdef12345` with actual issue ID
- No body required

**Note:**
- Calling this endpoint again will remove the upvote (toggle behavior)

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Issue upvoted",
  "data": {
    "upvotes": 6,
    "isUpvoted": true
  }
}
```

**Or if already upvoted:**
```json
{
  "success": true,
  "message": "Upvote removed",
  "data": {
    "upvotes": 5,
    "isUpvoted": false
  }
}
```

---

## 🔑 How to Get JWT Token

1. **Register or Login:**
   - Use `POST /api/auth/register` or `POST /api/auth/login`
   - Copy the `token` from the response

2. **Use Token in Protected Routes:**
   - In Postman, go to **Authorization** tab
   - Select **Bearer Token** from Type dropdown
   - Paste your token in the Token field
   - OR add manually in Headers: `Authorization: Bearer YOUR_TOKEN_HERE`

---

## 📝 Testing Checklist

### Authentication
- [ ] Register new user
- [ ] Login with registered user
- [ ] Get current user (with token)

### Issues (Public)
- [ ] Get all issues
- [ ] Get all issues with filters (status, category, priority)
- [ ] Get single issue by ID
- [ ] Get issues by user ID

### Issues (Protected - Login Required)
- [ ] Report new issue
- [ ] Update own issue (title, description)
- [ ] Delete own issue
- [ ] Upvote an issue
- [ ] Remove upvote (call upvote again)

### Admin Actions (If you have admin user)
- [ ] Update issue status
- [ ] Assign issue to someone
- [ ] Add admin notes

---

## 🐛 Common Errors

### 401 Unauthorized
- **Cause:** Missing or invalid JWT token
- **Solution:** Login again and get a new token

### 400 Bad Request
- **Cause:** Invalid request body or missing required fields
- **Solution:** Check request body matches the example

### 403 Forbidden
- **Cause:** Not authorized to perform this action
- **Solution:** Only reporter or admin can update/delete issues

### 404 Not Found
- **Cause:** Resource doesn't exist (wrong ID)
- **Solution:** Verify the ID is correct

### 500 Internal Server Error
- **Cause:** Server error (MongoDB connection, etc.)
- **Solution:** Check server logs

---

## 🚀 Quick Test Flow

1. **Health Check:**
   ```
   GET /api/health
   ```

2. **Register User:**
   ```
   POST /api/auth/register
   Body: { "name": "Test User", "email": "test@test.com", "password": "test123" }
   Copy the token from response
   ```

3. **Report Issue:**
   ```
   POST /api/issues
   Headers: Authorization: Bearer YOUR_TOKEN
   Body: { "title": "Test Issue", "description": "Test", "category": "other", "location": {...} }
   Copy the issue ID from response
   ```

4. **Get Issue:**
   ```
   GET /api/issues/ISSUE_ID
   ```

5. **Upvote Issue:**
   ```
   POST /api/issues/ISSUE_ID/upvote
   Headers: Authorization: Bearer YOUR_TOKEN
   ```

---

## 📋 Issue Categories

- `potholes`
- `streetlights`
- `waste`
- `water`
- `sewage`
- `roads`
- `parks`
- `graffiti`
- `traffic`
- `safety`
- `other`

## 📋 Issue Status Values

- `pending` (default when created)
- `in_progress`
- `resolved`
- `rejected`

## 📋 Priority Values

- `low`
- `medium` (default)
- `high`
- `urgent`

---

**Happy Testing! 🎉**

