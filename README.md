# Crowdfix Backend API

Backend API for the Crowdfix local issue reporting application built with Node.js, Express, and MongoDB.

## Features

- User authentication (Register/Login)
- Issue reporting system (Citizens can report local issues)
- Admin functionality (Authorities can view and manage issues)
- Issue management (Status updates, assignment, notes)
- Location-based issue tracking
- Category and priority classification
- Upvoting system for important issues
- Issue search and filtering by status, category, locality

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Run the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Issues
- `GET /api/issues` - Get all issues (with filters: status, category, locality, priority, search, page, limit)
- `GET /api/issues/:id` - Get single issue
- `POST /api/issues` - Report a new issue (Protected)
- `PUT /api/issues/:id` - Update an issue (Protected - Reporter can update title/description/images, Admin can update all fields)
- `DELETE /api/issues/:id` - Delete an issue (Protected - Reporter or Admin)
- `GET /api/issues/user/:userId` - Get issues reported by a user
- `POST /api/issues/:id/upvote` - Upvote an issue (Protected)

### Health Check
- `GET /api/health` - Check API status

## Deployment on Render

1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - A secure random string
   - `NODE_ENV` - production
   - `PORT` - Render will set this automatically
3. Deploy!

## CORS Configuration

The backend is configured to accept requests from any origin. For production, you may want to restrict this to your Flutter app's domain.

