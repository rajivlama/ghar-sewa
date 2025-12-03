# GharSewa (घरसेवा) - Nepal's Trusted Home Service Platform

A modern, full-stack home service marketplace platform built for the Nepali market, inspired by TaskRabbit. GharSewa connects customers with verified, background-checked service professionals for home services like plumbing, electrical work, cleaning, furniture assembly, and more.

## 🌟 Key Features

### For Customers
- **Browse Services**: Explore a wide range of home services with transparent, fixed pricing
- **Book Instantly**: Schedule services at your convenience with real-time availability
- **Track Bookings**: Monitor your service requests from booking to completion
- **7-Day Warranty**: All services come with a standard 7-day warranty
- **Rate & Review**: Share your experience and help others make informed decisions
- **Multiple Payments**: Pay via eSewa, Khalti, or cash

### For Taskers (Service Providers)
- **Verification Academy**: Complete background checks and professional training
- **Job Management**: Accept/decline job requests based on availability
- **Earnings Dashboard**: Track income, pending payouts, and transaction history
- **Build Reputation**: Receive ratings and reviews to grow your business
- **Flexible Schedule**: Set your own working hours and service areas

### For Administrators
- **Tasker Verification**: Review applications, verify documents, manage training
- **Service Management**: Add, edit, or remove service offerings
- **Platform Analytics**: Monitor bookings, revenue, user growth
- **User Management**: Manage customers and taskers on the platform
- **Warranty Claims**: Review and resolve warranty requests

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router) - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Beautiful notifications
- **React Icons** - Icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **NextAuth.js** - Authentication and session management
- **bcryptjs** - Password hashing

### Integrations
- **eSewa & Khalti** - Nepali payment gateways
- **Cloudinary** - Image/document storage (optional)

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- MongoDB (local or Atlas)
- Git

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd gharsewa
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the `.env.example` file to `.env.local` and update the values:

```bash
cp .env.example .env.local
```

Then edit `.env.local` with your actual values:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/gharsewa

# NextAuth
NEXTAUTH_SECRET=your-secret-key-min-32-characters
NEXTAUTH_URL=http://localhost:3000

# Payment Gateways (Test Mode)
ESEWA_MERCHANT_ID=test-merchant
ESEWA_SECRET_KEY=test-secret
KHALTI_SECRET_KEY=test-khalti-secret
KHALTI_PUBLIC_KEY=test-khalti-public

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=demo
CLOUDINARY_API_KEY=test-key
CLOUDINARY_API_SECRET=test-secret

# App Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=GharSewa
```

### 4. Seed the Database

Run the seed script to populate initial data:

```bash
npm run seed
```

This will create:
- Admin user
- Sample customers
- Sample taskers
- 12+ services across different categories

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👥 Test Credentials

After seeding, you can log in with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@test.com | password123 |
| Customer | customer@test.com | password123 |
| Tasker | tasker@test.com | password123 |

## 📁 Project Structure

```
gharsewa/
├── app/                      # Next.js 14 App Router
│   ├── (auth)/              # Auth pages (login, register)
│   ├── admin/               # Admin panel
│   ├── customer/            # Customer dashboard
│   ├── tasker/              # Tasker dashboard
│   ├── api/                 # API routes
│   │   ├── auth/            # Authentication endpoints
│   │   ├── bookings/        # Booking management
│   │   ├── services/        # Service management
│   │   ├── ratings/         # Rating & review system
│   │   ├── warranties/      # Warranty management
│   │   └── taskers/         # Tasker verification
│   ├── services/            # Public service browsing
│   ├── rate-card/           # Transparent pricing page
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/              # Reusable React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ServiceCard.tsx
│   └── BookingCard.tsx
├── lib/                     # Utility libraries
│   ├── db.ts                # MongoDB connection
│   ├── auth.ts              # NextAuth configuration
│   ├── utils.ts             # Helper functions
│   └── payment.ts           # Payment gateway integration
├── models/                  # Mongoose schemas
│   ├── User.ts
│   ├── Service.ts
│   ├── Booking.ts
│   ├── Rating.ts
│   ├── Warranty.ts
│   ├── Transaction.ts
│   ├── CustomerProfile.ts
│   ├── TaskerProfile.ts
│   └── Notification.ts
├── types/                   # TypeScript type definitions
│   ├── index.ts
│   └── next-auth.d.ts
├── scripts/                 # Utility scripts
│   └── seed.ts              # Database seeding
├── middleware.ts            # Next.js middleware for auth
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🔑 Key Features Implementation

### Authentication & Authorization
- Role-based access control (Customer, Tasker, Admin)
- Protected routes using Next.js middleware
- Session management with NextAuth.js
- Password hashing with bcryptjs

### Verification Academy System
Taskers go through a comprehensive onboarding:
1. Application submission
2. Document verification (citizenship, police report)
3. Training scheduled
4. Training completed (soft skills, hygiene, punctuality)
5. Approved and active

### Standardized Rate Card
- Fixed, transparent pricing for all services
- No hidden charges
- Category-wise pricing display
- Additional charges clearly listed

### 7-Day Warranty System
- Automatic warranty creation on job completion
- Customers can file warranty claims
- Admin review and resolution workflow
- Status tracking (Active, Claimed, Resolved, Expired)

### Rating & Review System
- 5-star rating system
- Written reviews with photo uploads
- Display on tasker profiles
- Admin moderation capabilities

### Payment Integration
- eSewa integration (primary)
- Khalti integration (secondary)
- Cash on completion option
- Secure payment flow with transaction tracking

## 🎨 Design Philosophy

GharSewa follows TaskRabbit's design principles:
- **Clean & Modern**: Minimalist UI with clear hierarchy
- **Mobile-First**: Responsive design optimized for mobile devices
- **Trust-Building**: Verification badges, transparency messaging, safety guarantees
- **Fast & Efficient**: Optimized loading with Next.js server components
- **Accessible**: ARIA labels, keyboard navigation, proper color contrast

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based session tokens
- Protected API routes
- CSRF protection
- Input validation with Zod
- XSS prevention
- SQL injection prevention (MongoDB)

## 📱 Pages & Routes

### Public Routes
- `/` - Homepage
- `/services` - Browse all services
- `/rate-card` - Transparent pricing
- `/login` - User login
- `/register` - User registration
- `/become-tasker` - Tasker application info

### Customer Routes (Protected)
- `/customer/dashboard` - Overview & stats
- `/customer/bookings` - Booking history
- `/customer/warranties` - Warranty tracking
- `/customer/profile` - Profile management

### Tasker Routes (Protected)
- `/tasker/dashboard` - Earnings & overview
- `/tasker/jobs` - Job management
- `/tasker/earnings` - Financial tracking
- `/tasker/ratings` - Reviews & feedback
- `/tasker/profile` - Profile & verification

### Admin Routes (Protected)
- `/admin/dashboard` - Platform analytics
- `/admin/taskers` - Tasker verification
- `/admin/services` - Service management
- `/admin/bookings` - Booking oversight
- `/admin/users` - User management

## 🧪 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Services
- `GET /api/services` - List all services
- `GET /api/services/[id]` - Get single service
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/[id]` - Update service (Admin)
- `DELETE /api/services/[id]` - Delete service (Admin)

### Bookings
- `GET /api/bookings` - List bookings (filtered by role)
- `POST /api/bookings` - Create booking
- `GET /api/bookings/[id]` - Get booking details
- `PUT /api/bookings/[id]` - Update booking status

### Ratings
- `GET /api/ratings` - List ratings
- `POST /api/ratings` - Submit rating

### Warranties
- `GET /api/warranties` - List warranties
- `POST /api/warranties` - File warranty claim

### Taskers
- `GET /api/taskers` - List taskers
- `PUT /api/taskers` - Update verification (Admin)

### Admin
- `GET /api/admin/stats` - Platform statistics

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

### Manual Deployment

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🔄 Database Models

### User
- Authentication & basic info
- Multi-role support (Customer, Tasker, Admin)
- Email & phone verification

### Service
- Name, description, category
- Pricing & duration
- Warranty information
- What's included & additional charges

### Booking
- Customer, tasker, service references
- Status tracking
- Payment information
- Address & scheduling details

### Warranty
- 7-day warranty tracking
- Claim filing & resolution
- Status management

### Rating
- 5-star ratings
- Reviews with photos
- Tasker responses

## 📈 Future Enhancements

- [ ] Real-time chat between customers and taskers
- [ ] In-app video calls
- [ ] Live location tracking
- [ ] Push notifications
- [ ] B2B facility management packages
- [ ] Multi-language support (Nepali translations)
- [ ] Advanced analytics dashboard
- [ ] Automated tasker matching algorithm
- [ ] Subscription plans for regular customers
- [ ] Referral program

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for Nepal

## 🙏 Acknowledgments

- Inspired by TaskRabbit
- Built for the Nepali market
- Addressing local challenges with global best practices

---

**GharSewa** - Making home services safe, transparent, and reliable in Nepal 🇳🇵

