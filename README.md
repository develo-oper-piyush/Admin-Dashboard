# Volunteer Registration System

A simple full-stack volunteer registration app built with React, React Router, Express, and MongoDB.

## Features

- Public volunteer registration form
- Admin authentication with JWT
- Admin dashboard with registration totals
- Volunteer search, approval, rejection, and deletion
- CSV report export
- MongoDB database connection through `.env`

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Update `.env`:

   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/volunteer_registration
   JWT_SECRET=change_this_to_a_long_random_secret
   CLIENT_URL=http://localhost:5173
   ```

3. Make sure MongoDB is running locally, or replace `MONGO_URI` with your MongoDB Atlas connection string.

4. Start the app:

   ```bash
   npm run dev
   ```

5. Open the frontend at:

   ```text
   http://localhost:5173
   ```

## Main Routes

- `/` - Home
- `/register` - Volunteer registration
- `/admin/signup` - Create admin account
- `/admin/login` - Admin login
- `/admin` - Dashboard
- `/admin/volunteers` - Manage volunteers
- `/admin/reports` - Reports and CSV export
