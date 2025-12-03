# GharSewa Quick Start Guide

Get GharSewa up and running in under 5 minutes!

## Prerequisites Checklist

- ✅ Node.js 18+ installed
- ✅ MongoDB running (local or Atlas)
- ✅ Git installed

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment

The `.env.local` file is already created with test credentials. For production, update with real values.

### 3. Start MongoDB

If using local MongoDB:

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

For MongoDB Atlas, update `MONGODB_URI` in `.env.local` with your connection string.

### 4. Seed the Database

```bash
npm run seed
```

Expected output:
```
✅ Connected to MongoDB
🗑️  Cleared existing data
✅ Created admin user
✅ Created customer users
✅ Created tasker users
✅ Created services
🎉 Database seeded successfully!
```

### 5. Start the Application

```bash
npm run dev
```

Open http://localhost:3000

## Test the Application

### Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@test.com | password123 |
| **Customer** | customer@test.com | password123 |
| **Tasker** | tasker@test.com | password123 |

### What to Test

#### As Customer
1. Browse services at `/services`
2. View rate card at `/rate-card`
3. Login and access dashboard at `/customer/dashboard`
4. View bookings and warranties

#### As Tasker
1. Login with tasker credentials
2. Access dashboard at `/tasker/dashboard`
3. View jobs, earnings, and ratings
4. Check verification status

#### As Admin
1. Login with admin credentials
2. Access dashboard at `/admin/dashboard`
3. View platform statistics
4. Manage taskers, services, and bookings

## Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Seed database
npm run seed

# Linting
npm run lint
```

## Common Issues & Solutions

### MongoDB Connection Failed

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env.local`
- For local MongoDB: `mongodb://localhost:27017/gharsewa`
- For Atlas: Use your Atlas connection string

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Module Not Found Errors

**Solution:**
```bash
# Clean install
rm -rf node_modules
rm package-lock.json
npm install
```

## Project Structure Overview

```
gharsewa/
├── app/                    # Next.js pages and routing
│   ├── api/               # API endpoints
│   ├── customer/          # Customer dashboard
│   ├── tasker/            # Tasker dashboard
│   ├── admin/             # Admin panel
│   └── ...
├── components/            # Reusable UI components
├── lib/                   # Utilities and configurations
├── models/                # Database schemas
├── types/                 # TypeScript types
└── scripts/               # Utility scripts
```

## Key Features Implemented

### ✅ Authentication & Authorization
- Multi-role system (Customer, Tasker, Admin)
- Protected routes with middleware
- Session management

### ✅ Service Management
- 12+ pre-seeded services
- Category-wise organization
- Transparent pricing

### ✅ Booking System
- Create and track bookings
- Status management
- Payment integration (placeholder)

### ✅ Verification Academy
- Tasker verification workflow
- Document upload system
- Training tracking

### ✅ Warranty System
- 7-day warranty on services
- Claim filing and tracking
- Admin resolution workflow

### ✅ Rating & Review
- 5-star rating system
- Written reviews
- Photo uploads support

### ✅ Three Complete Dashboards
- Customer: Bookings, warranties, profile
- Tasker: Jobs, earnings, ratings
- Admin: Analytics, verification, management

## Next Steps

1. **Customize Services**: Edit services in `/admin/services`
2. **Configure Payments**: Add real payment gateway credentials
3. **Add Content**: Update homepage and marketing pages
4. **Setup Email**: Configure SMTP for notifications
5. **Deploy**: Deploy to Vercel or your preferred platform

## Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project on Vercel
3. Add environment variables
4. Deploy!

```bash
# Or use Vercel CLI
vercel
```

## Getting Help

- 📖 Read the full [README.md](README.md)
- 🐛 Found a bug? Open an issue
- 💡 Have an idea? Submit a feature request

## Quick Reference

### Important URLs (Development)

- Homepage: http://localhost:3000
- Services: http://localhost:3000/services
- Rate Card: http://localhost:3000/rate-card
- Customer Dashboard: http://localhost:3000/customer/dashboard
- Tasker Dashboard: http://localhost:3000/tasker/dashboard
- Admin Dashboard: http://localhost:3000/admin/dashboard

### Environment Variables

All environment variables are in `.env.local`. Key ones:

- `MONGODB_URI`: Database connection
- `NEXTAUTH_SECRET`: Auth secret (min 32 chars)
- `NEXTAUTH_URL`: Application URL

### Database Collections

- `users`: All user accounts
- `services`: Service catalog
- `bookings`: Customer bookings
- `ratings`: Reviews and ratings
- `warranties`: Warranty claims
- `transactions`: Payment records
- `customerprofiles`: Customer data
- `taskerprofiles`: Tasker data

---

**Happy Coding! 🚀**

If you encounter any issues, check the full README.md or the troubleshooting section above.


