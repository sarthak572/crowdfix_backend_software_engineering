# Postman Quick Reference

## Base URL
```
https://crowdfix-backend-software-engineering.onrender.com
```

---

## 🔵 Authentication

### 1. Register User
```
POST https://crowdfix-backend-software-engineering.onrender.com/api/auth/register
Headers: Content-Type: application/json
Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890"
}
```

### 2. Login
```
POST https://crowdfix-backend-software-engineering.onrender.com/api/auth/login
Headers: Content-Type: application/json
Body:
{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Get Current User (Protected)
```
GET https://crowdfix-backend-software-engineering.onrender.com/api/auth/me
Headers: Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🟢 Issues (Public)

### 4. Get All Issues
```
GET https://crowdfix-backend-software-engineering.onrender.com/api/issues
```

### 5. Get Issues with Filters
```
GET https://crowdfix-backend-software-engineering.onrender.com/api/issues?status=pending&category=potholes&page=1&limit=10
```

### 6. Get Single Issue
```
GET https://crowdfix-backend-software-engineering.onrender.com/api/issues/ISSUE_ID_HERE
```

### 7. Get Issues by User
```
GET https://crowdfix-backend-software-engineering.onrender.com/api/issues/user/USER_ID_HERE
```

---

## 🔴 Issues (Protected - Need Token)

### 8. Report New Issue
```
POST https://crowdfix-backend-software-engineering.onrender.com/api/issues
Headers: 
  Content-Type: application/json
  Authorization: Bearer YOUR_TOKEN_HERE
Body:
{
  "title": "Pothole on Main Street",
  "description": "Large pothole causing vehicle damage",
  "category": "potholes",
  "priority": "high",
  "location": {
    "address": "123 Main Street",
    "latitude": 28.7041,
    "longitude": 77.1025,
    "locality": "Downtown",
    "city": "Delhi",
    "pinCode": "110001"
  },
  "images": []
}
```

### 9. Update Issue (Reporter - can only update title, description, images)
```
PUT https://crowdfix-backend-software-engineering.onrender.com/api/issues/ISSUE_ID_HERE
Headers:
  Content-Type: application/json
  Authorization: Bearer YOUR_TOKEN_HERE
Body:
{
  "title": "Updated Title",
  "description": "Updated description",
  "images": []
}
```

### 10. Update Issue (Admin - can update everything)
```
PUT https://crowdfix-backend-software-engineering.onrender.com/api/issues/ISSUE_ID_HERE
Headers:
  Content-Type: application/json
  Authorization: Bearer YOUR_TOKEN_HERE
Body:
{
  "status": "in_progress",
  "priority": "urgent",
  "adminNotes": "Assigned to maintenance team",
  "assignedTo": "USER_ID_HERE"
}
```

### 11. Delete Issue
```
DELETE https://crowdfix-backend-software-engineering.onrender.com/api/issues/ISSUE_ID_HERE
Headers: Authorization: Bearer YOUR_TOKEN_HERE
```

### 12. Upvote Issue
```
POST https://crowdfix-backend-software-engineering.onrender.com/api/issues/ISSUE_ID_HERE/upvote
Headers: Authorization: Bearer YOUR_TOKEN_HERE
```

---

## 🟡 Health Check

### 13. Check API Status
```
GET https://crowdfix-backend-software-engineering.onrender.com/api/health
```

---

## 📝 Quick Test Steps

1. **Health Check:** `GET /api/health`
2. **Register:** `POST /api/auth/register` → Copy `token`
3. **Login:** `POST /api/auth/login` → Copy `token` (or use from step 2)
4. **Report Issue:** `POST /api/issues` (with token) → Copy `_id` from response
5. **Get Issue:** `GET /api/issues/ISSUE_ID`
6. **Upvote:** `POST /api/issues/ISSUE_ID/upvote` (with token)

---

## 🔑 How to Use Token in Postman

### Method 1: Bearer Token (Recommended)
1. Click **Authorization** tab in Postman
2. Select **Bearer Token** from dropdown
3. Paste your token

### Method 2: Manual Header
1. Click **Headers** tab
2. Add: `Authorization` = `Bearer YOUR_TOKEN_HERE`

---

## 📋 Valid Values

**Categories:** `potholes`, `streetlights`, `waste`, `water`, `sewage`, `roads`, `parks`, `graffiti`, `traffic`, `safety`, `other`

**Status:** `pending`, `in_progress`, `resolved`, `rejected`

**Priority:** `low`, `medium`, `high`, `urgent`

---

**See `POSTMAN_API_TESTING.md` for detailed documentation with examples!**

