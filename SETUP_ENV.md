# Environment Variables Setup

## Create .env file

1. Create a file named `.env` in the `backend` directory (same location as this file)

2. Copy the following content into the `.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Fill in the values:

1. **MONGODB_URI**: Your MongoDB connection string
   - For local MongoDB: `mongodb://localhost:27017/crowdfix`
   - For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/crowdfix?retryWrites=true&w=majority`

2. **JWT_SECRET**: A random secret string for JWT token signing
   - Generate a secure random string (e.g., use a password generator)
   - Example: `my_super_secret_jwt_key_12345`

3. **PORT**: Server port (default is 5000, you can change it)

4. **NODE_ENV**: Environment mode (`development` or `production`)

## Quick Setup

If you're setting up MongoDB Atlas (cloud database):

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Create a database user
4. Whitelist IP (use 0.0.0.0/0 for testing, or your IP)
5. Get connection string and paste it in MONGODB_URI

## Example .env file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/crowdfix?retryWrites=true&w=majority
JWT_SECRET=my_very_secure_random_secret_key_2024
NODE_ENV=development
```

## Important Notes:

- **Never commit the `.env` file to git** - it's already in .gitignore
- The `.env` file should only exist locally on your machine
- For deployment (Render), add these variables in the Render dashboard environment variables section

