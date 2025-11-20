# Deployment Guide for Render

This guide will help you deploy the Crowdfix backend to Render.

## Prerequisites

1. A GitHub account
2. A Render account (sign up at https://render.com)
3. A MongoDB database (MongoDB Atlas recommended)

## Step 1: Push Code to GitHub

1. Initialize git repository (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub and push your code:
   ```bash
   git remote add origin https://github.com/yourusername/crowdfix.git
   git push -u origin main
   ```

## Step 2: Set Up MongoDB Atlas (Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for Render)
5. Get your connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/crowdfix?retryWrites=true&w=majority
   ```

## Step 3: Deploy to Render

1. **Log in to Render Dashboard:**
   - Go to https://dashboard.render.com
   - Sign up or log in

2. **Create New Web Service:**
   - Click "New +" button
   - Select "Web Service"
   - Connect your GitHub repository
   - Select the repository containing your code

3. **Configure the Service:**
   - **Name:** `crowdfix-backend` (or your preferred name)
   - **Environment:** `Node`
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Root Directory:** Leave empty or set to `backend`

4. **Set Environment Variables:**
   Click "Advanced" and add the following environment variables:
   
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crowdfix?retryWrites=true&w=majority
   JWT_SECRET=your-super-secret-jwt-key-change-this-to-random-string
   NODE_ENV=production
   PORT=10000
   ```
   
   **Important:**
   - Replace `MONGODB_URI` with your actual MongoDB Atlas connection string
   - Replace `JWT_SECRET` with a strong random string (use a password generator)
   - Render automatically sets PORT, but you can specify it if needed

5. **Select Plan:**
   - Choose "Free" plan for testing
   - Upgrade later if needed

6. **Deploy:**
   - Click "Create Web Service"
   - Render will automatically build and deploy your application

## Step 4: Get Your API URL

After deployment, Render will provide you with a URL like:
```
https://crowdfix-backend.onrender.com
```

Your API endpoints will be available at:
```
https://crowdfix-backend.onrender.com/api
```

## Step 5: Test Your Deployment

1. Check health endpoint:
   ```
   https://crowdfix-backend.onrender.com/api/health
   ```

2. You should see:
   ```json
   {
     "status": "OK",
     "message": "Crowdfix API is running",
     "timestamp": "2024-01-01T00:00:00.000Z"
   }
   ```

## Step 6: Update Flutter App

Update the API URL in your Flutter app:

1. Open `flutter_app/lib/config/api_config.dart`
2. Update the production URL:
   ```dart
   static const String productionUrl = 'https://your-app-name.onrender.com/api';
   ```

3. Update `flutter_app/lib/services/api_service.dart` if needed to use production URL

## Troubleshooting

### Common Issues:

1. **Build Fails:**
   - Check that `package.json` is in the correct location
   - Verify Node version in Render settings (Node 18+ recommended)

2. **Application Crashes:**
   - Check Render logs for errors
   - Verify all environment variables are set correctly
   - Ensure MongoDB connection string is correct

3. **MongoDB Connection Fails:**
   - Verify your IP is whitelisted in MongoDB Atlas (use 0.0.0.0/0 for Render)
   - Check connection string credentials
   - Ensure network access is allowed

4. **Slow First Request:**
   - Render free tier spins down after inactivity
   - First request after idle time may take 30-60 seconds
   - Consider upgrading to paid plan for always-on service

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/crowdfix` |
| `JWT_SECRET` | Secret key for JWT tokens | `your-random-secret-key-here` |
| `NODE_ENV` | Environment mode | `production` |
| `PORT` | Server port (usually auto-set by Render) | `10000` |

## Additional Tips

1. **Enable Auto-Deploy:**
   - Render automatically deploys on every push to main branch
   - You can disable this in settings

2. **Custom Domain:**
   - Add your custom domain in Render settings
   - Update DNS records as instructed

3. **Monitoring:**
   - Use Render's built-in logs
   - Set up alerts for crashes

4. **Database Backups:**
   - MongoDB Atlas provides automatic backups
   - Configure backup schedule in Atlas dashboard

## Support

For issues with:
- **Render:** Check Render documentation or support
- **MongoDB Atlas:** Check MongoDB Atlas documentation
- **Application Code:** Review application logs in Render dashboard

