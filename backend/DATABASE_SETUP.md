# Database Setup Guide

## Step 1: Create .env file

Create a `.env` file in the backend directory with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_NAME=smartgear
DB_USER=root
DB_PASSWORD=

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# JWT Secret (for authentication)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Session Secret
SESSION_SECRET=your-super-secret-session-key-change-this-in-production
```

**Important:** Replace the password field with your actual MySQL root password if you have one set.

## Step 2: Run Database Setup

```bash
node setup-database.js
```

This will:
- Create the `smartgear` database
- Create all necessary tables
- Set up the database structure

## Step 3: Populate Products

```bash
node seed-products.js
```

This will add all 84 products to your database.

## Step 4: Start the Server

```bash
npm run dev
```

## Troubleshooting

### If you get connection errors:
1. Make sure MySQL is running
2. Check your MySQL credentials in the .env file
3. Ensure your MySQL user has CREATE DATABASE privileges

### If you get "Access denied" errors:
1. Check your MySQL root password
2. Make sure MySQL is running on localhost:3306
3. Try connecting to MySQL manually to verify credentials

### Alternative: Use MySQL Workbench or phpMyAdmin
If command line doesn't work, you can:
1. Open MySQL Workbench or phpMyAdmin
2. Create a database named `smartgear`
3. Then run the setup script
