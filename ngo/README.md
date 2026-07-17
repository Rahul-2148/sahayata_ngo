# NGO Platform - Production-Grade Implementation

> A complete, professional NGO platform built with Next.js 16, TypeScript, MongoDB, and NextAuth.js. Features 5-role multi-tier access control, complete donation system with Razorpay + Stripe integration, comprehensive admin dashboard, and production-ready architecture.

## ✨ Features Implemented

### 🔐 Authentication & Authorization
- **NextAuth.js with JWT Strategy** - Secure session management
- **Email/Password Credentials Provider** - Login and registration
- **5-Tier Role System**:
  - **USER** - Regular donors and supporters
  - **TEAM_MEMBER** - Team collaboration and campaigns
  - **ADMIN** - Platform administration
  - **SUPER_ADMIN** - System-wide management
  - **DEVELOPER** - API access and integrations
- **Role-Based Access Control (RBAC)** - Edge middleware protection
- **Permission-Based Actions** - Granular control system

### 💰 Donation System
- **Razorpay Integration** - India payments (INR)
- **Stripe Integration** - International payments (USD, EUR, etc.)
- **Payment Verification** - Secure signature validation
- **Transaction Tracking** - Complete payment history
- **Webhook Support** - Real-time payment notifications
- **Donation History** - User donation tracking

### 👥 Multi-Role Dashboards
- **User Dashboard** - View profile, make donations, donation history
- **Team Dashboard** - Manage team, campaigns, and analytics
- **Admin Dashboard** - User and donation management
- **Super Admin Dashboard** - System-wide controls and settings
- **Developer Dashboard** - API keys and integrations

### 📊 Reporting & Analytics
- **Revenue Analytics** - Track total donations over time
- **User Analytics** - Active users, total users
- **Transaction Analytics** - Success/failure rates
- **Payment Method Breakdown** - Razorpay vs Stripe usage
- **Daily Revenue Chart** - Trend analysis

### 🛠️ Admin Features
- **User Management** - List, filter, and update user roles/status
- **Donation Management** - View and filter donations
- **Reports Dashboard** - Key metrics at a glance
- **Role Assignment** - Assign roles to users (Super Admin only)
- **Status Updates** - Activate/suspend/deactivate users

### 🗄️ Database Models
- **User** - User profiles, roles, authentication
- **Team** - Team management with members
- **Donation** - Donation records and metadata
- **Transaction** - Payment gateway transactions
- **Audit** - System-wide audit logging

### 🎨 UI/UX
- **Responsive Design** - Mobile-first approach
- **Tailwind CSS v4** - Modern styling system
- **Gradient Themes** - Beautiful gradient backgrounds per role
- **Form Validation** - Zod schema validation
- **Error Handling** - User-friendly error messages
- **Loading States** - Proper loading indicators

## 🚀 Getting Started

### 1. Prerequisites

You'll need accounts with these services:

#### MongoDB Atlas (Database)
1. Visit [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/database`

#### Razorpay (India Payments)
1. Visit [razorpay.com](https://razorpay.com)
2. Sign up and complete KYC
3. Go to Settings → API Keys
4. Copy Key ID and Key Secret

#### Stripe (International Payments)
1. Visit [stripe.com](https://stripe.com)
2. Create a Stripe account
3. Go to Developers → API Keys
4. Copy Publishable Key and Secret Key

#### Cloudinary (Image Upload)
1. Visit [cloudinary.com](https://cloudinary.com)
2. Create a free account
3. Get Cloud Name, API Key, and API Secret

### 2. Installation

Clone the repository and install dependencies:

```bash
# Install dependencies
npm install --legacy-peer-deps

# Create local environment file
cp .env.example .env.local

# Update .env.local with your credentials
```

### 3. Environment Configuration

Edit `.env.local` with your credentials:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ngo_platform
MONGODB_DB_NAME=ngo_platform

# NextAuth
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your-key-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Seed Configuration
SEED_API_KEY=dev_seed_key
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=Password123!
```

### 4. Seed Initial Data

Create an admin user and sample team:

```bash
# Call the seed endpoint (development only)
curl http://localhost:3000/api/seed?key=dev_seed_key
```

Response:
```json
{
  "ok": true,
  "admin": {
    "email": "admin@example.com",
    "id": "user-id"
  },
  "team": {
    "id": "team-id",
    "name": "Core Team"
  }
}
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧑‍💻 Demo Credentials

After seeding, use these credentials:

```
Email: admin@example.com
Password: Password123!
```

## 📁 Project Structure

```
src/
├── app/
│   ├── (user)/               # User role routes
│   │   ├── dashboard/
│   │   ├── donate/
│   │   └── donations/
│   ├── (admin)/              # Admin routes
│   │   ├── dashboard/
│   │   ├── users/
│   │   ├── donations/
│   │   └── reports/
│   ├── (team)/               # Team member routes
│   ├── (super-admin)/        # Super admin routes
│   ├── (developer)/          # Developer routes
│   ├── auth/                 # Auth pages
│   │   ├── signin/
│   │   └── signup/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth handler
│   │   ├── donations/             # Donation endpoints
│   │   ├── admin/                 # Admin endpoints
│   │   └── webhooks/              # Payment webhooks
│   ├── layout.tsx            # Root layout with SessionProvider
│   └── page.tsx              # Home/landing page
├── lib/
│   ├── auth.ts               # NextAuth configuration
│   ├── api.ts                # API response helpers
│   ├── logger.ts             # Structured logging
│   ├── env.ts                # Environment validation
│   └── health.ts             # Health check utility
├── middleware.ts             # Edge middleware for RBAC
├── middleware/
│   ├── dbConnect.ts          # Database connection wrapper
│   ├── roleCheck.ts          # Role/permission checking
│   ├── errorHandler.ts       # Error handling
│   ├── validate.ts           # Request validation
│   └── rateLimit.ts          # Rate limiting
├── services/
│   └── paymentService.ts     # Razorpay + Stripe integration
├── models/
│   ├── User.ts               # User schema
│   ├── Team.ts               # Team schema
│   ├── Donation.ts           # Donation schema
│   ├── Transaction.ts        # Transaction schema
│   ├── Audit.ts              # Audit log schema
│   └── index.ts              # Model exports
├── validators/
│   ├── auth.ts               # Auth Zod schemas
│   └── donation.ts           # Donation schemas
├── constants/
│   └── roles.ts              # Role definitions & permissions
├── components/
│   ├── ui/                   # shadcn/ui components
│   └── providers/
│       └── AuthSessionProvider.tsx
├── config/
│   ├── database.ts           # MongoDB connection
│   ├── razorpay.ts           # Razorpay config
│   ├── stripe.ts             # Stripe config
│   └── cloudinary.ts         # Cloudinary config
├── styles/
│   └── globals.css           # Tailwind CSS v4 styles
└── types/
    └── next-auth.d.ts        # NextAuth type extensions
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signin` - User sign-in
- `POST /api/auth/signup` - User registration
- `GET|POST /api/auth/[...nextauth]` - NextAuth provider

### Donations
- `POST /api/donations` - Create donation order
- `GET /api/donations` - Get donation history
- `POST /api/donations/verify/razorpay` - Verify Razorpay payment

### Webhooks
- `POST /api/webhooks/stripe` - Stripe webhook

### Admin
- `GET /api/admin/users` - List users
- `PATCH /api/admin/users` - Update user role/status
- `GET /api/admin/reports` - Get analytics reports

### System
- `GET /api/health` - System health check
- `GET /api/seed` - Seed initial data (dev only)

## 🗂️ Route Groups & Access Control

| Route Group | Min. Role | Features |
|-------------|-----------|----------|
| `/` | Public | Home page, sign-up, sign-in |
| `/user` | USER | Dashboard, donations, history |
| `/team` | TEAM_MEMBER | Team management, campaigns |
| `/admin` | ADMIN | User mgmt, donations, reports |
| `/super-admin` | SUPER_ADMIN | System settings, all features |
| `/developer` | DEVELOPER | API access, webhooks |
| `/auth` | Public | Sign-in, sign-up, forgot password |

## 🔐 Security Features

- ✅ **JWT-based Authentication** - Secure token handling
- ✅ **Role-Based Access Control** - Edge middleware protection
- ✅ **Permission Checks** - Fine-grained authorization
- ✅ **Payment Signature Verification** - Razorpay + Stripe
- ✅ **Rate Limiting** - Request throttling
- ✅ **Environment Validation** - Required env vars checking
- ✅ **Error Handling** - Secure error responses
- ✅ **Audit Logging** - System action tracking

## 📈 Scaling Recommendations

### For Production:
1. **Replace in-memory rate limiter** with Redis
2. **Use Stripe webhook signature verification** in production
3. **Enable MongoDB connection pooling** (already configured)
4. **Set up CloudFlare** for CDN/DDoS protection
5. **Use environment-specific secrets** (AWS Secrets Manager or HashiCorp Vault)
6. **Configure backup strategies** for MongoDB
7. **Set up monitoring** (Sentry, DataDog, New Relic)
8. **Enable logging aggregation** (ELK, Splunk)
9. **Implement caching** (Redis for sessions, queries)
10. **Use load balancing** for horizontal scaling

## 🧪 Testing

### Manual Testing Flow:

1. **Sign Up**: [http://localhost:3000/auth/signup](http://localhost:3000/auth/signup)
2. **Sign In**: [http://localhost:3000/auth/signin](http://localhost:3000/auth/signin)
3. **User Dashboard**: [http://localhost:3000/user/dashboard](http://localhost:3000/user/dashboard)
4. **Make Donation**: [http://localhost:3000/user/donate](http://localhost:3000/user/donate)
5. **View Donations**: [http://localhost:3000/user/donations](http://localhost:3000/user/donations)

### Admin Testing:
1. Seed admin user
2. Sign in with admin@example.com
3. Access [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)
4. Manage users: [http://localhost:3000/admin/users](http://localhost:3000/admin/users)
5. View donations: [http://localhost:3000/admin/donations](http://localhost:3000/admin/donations)
6. View reports: [http://localhost:3000/admin/reports](http://localhost:3000/admin/reports)

## 🚢 Deployment

### Vercel (Recommended for Next.js)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables on Vercel
Set all `.env.local` variables in Vercel Project Settings → Environment Variables

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint documentation.

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Failed**
- Check MONGODB_URI in .env.local
- Verify IP whitelist in MongoDB Atlas
- Ensure database is created

**Payment Gateway Errors**
- Verify API keys in .env.local
- Check payment gateway account settings
- Confirm webhook URLs are correct

**NextAuth Errors**
- Generate new NEXTAUTH_SECRET: `openssl rand -base64 32`
- Verify NEXTAUTH_URL matches deployment domain
- Check JWT_SECRET is set

**Build Errors**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Next.js cache: `rm -rf .next`
- Check TypeScript errors: `npm run type-check`

## 📄 License

This project is proprietary. All rights reserved.

## 👥 Support

For issues or questions:
- Email: support@ngoplatform.com
- Documentation: [https://docs.ngoplatform.com](https://docs.ngoplatform.com)

---

**Happy Coding! 🚀**

4. **Cloudinary** (File Storage)
   - Go to [cloudinary.com](https://cloudinary.com)
   - Create account → Dashboard
   - Get: Cloud Name, API Key, API Secret

5. **Node.js** (18.17.0+) and npm (9.0+)

## 📦 Installation & Setup

### Step 1: Clone & Install Dependencies

\`\`\`bash
git clone <your-repo>
cd ngo-platform
npm install
\`\`\`

### Step 2: Configure Environment Variables

Copy the example file and update it with your credentials:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit \`.env.local\` with your credentials:

\`\`\`env
# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ngo_platform?retryWrites=true&w=majority
MONGODB_DB_NAME=ngo_platform

# NextAuth
NEXTAUTH_SECRET=<generate-using-openssl>  # openssl rand -base64 32
NEXTAUTH_URL=http://localhost:3000

# JWT
JWT_SECRET=<generate-using-openssl>
JWT_EXPIRY=7d

# Razorpay (India)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=xxxxxxxxxxxx

# Stripe (International)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxxx
\`\`\`

### Step 3: Generate Secrets

\`\`\`bash
# Generate NEXTAUTH_SECRET
openssl rand -base64 32

# Generate JWT_SECRET
openssl rand -base64 32
\`\`\`

### Step 4: Start Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏛️ Project Structure

\`\`\`
src/
├── app/                          # Next.js App Router
│   ├── (public)/                 # Public routes
│   ├── (auth)/                   # Auth routes (login, signup)
│   ├── (user)/                   # User dashboard
│   ├── (admin)/                  # Admin dashboard
│   ├── (team)/                   # Team dashboard
│   ├── (super-admin)/            # Super admin dashboard
│   ├── (developer)/              # Developer dashboard
│   ├── api/                      # API routes
│   └── layout.tsx                # Root layout
├── components/                   # Reusable UI components
├── lib/                          # Utility functions
├── services/                     # Business logic
├── store/                        # Redux state management
├── types/                        # TypeScript interfaces
├── models/                       # Mongoose schemas
├── middleware/                   # Custom middlewares
├── config/                       # Configuration files
├── constants/                    # App constants
└── styles/                       # Global styles

\`\`\`

## 👥 User Roles & Permissions

| Role | Access Level | Features |
|------|-------------|----------|
| **USER** | Basic | View profile, Make donations, View history |
| **TEAM_MEMBER** | Medium | Team management, Team analytics |
| **ADMIN** | High | User management, Donation oversight, Reports |
| **SUPER_ADMIN** | Admin+ | System management, Payment management |
| **DEVELOPER** | Technical | API access, Integration management, Logs |

### Dashboard Routes

- User: `/user/dashboard`
- Team Member: `/team/dashboard`
- Admin: `/admin/dashboard`
- Super Admin: `/super-admin/dashboard`
- Developer: `/developer/dashboard`

## 💳 Payment System Architecture

### Razorpay Integration (India)

Handles INR donations with:
- Order creation & tracking
- Payment verification via signatures
- Webhook handling for real-time updates
- Refund management

### Stripe Integration (International)

Handles multi-currency payments with:
- Payment Intent creation
- 3D Secure authentication
- SCA compliance
- Webhook management

### Payment Flow

\`\`\`
User → Select Payment Method → Payment Gateway
→ Verify Payment → Webhook Callback → Update DB → Confirmation
\`\`\`

## 🔐 Security Features

- ✅ JWT-based authentication with NextAuth.js
- ✅ Role-based access control (RBAC)
- ✅ Input validation with Zod
- ✅ Secure password hashing (bcryptjs)
- ✅ HTTPS headers & CSP
- ✅ MongoDB connection pooling
- ✅ Rate limiting ready
- ✅ Environment variable isolation

## 📊 Scalability Measures

1. **Database**
   - MongoDB Atlas auto-scaling
   - Connection pooling (2-10 connections)
   - Proper indexing strategy

2. **API Design**
   - Stateless API routes
   - Redis caching ready
   - Pagination support (1-100 items)

3. **Frontend**
   - Server components for performance
   - RTK Query caching
   - Image optimization via Cloudinary
   - Code splitting via dynamic imports

4. **Deployment**
   - Optimized Next.js build
   - Edge functions ready
   - Environment-based config

## 🛠️ Development Commands

\`\`\`bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Database migration
npm run db:migrate

# Seed database
npm run db:seed
\`\`\`

## 📝 Environment Variables Checklist

- [ ] MONGODB_URI configured
- [ ] NEXTAUTH_SECRET generated
- [ ] JWT_SECRET generated
- [ ] Razorpay keys added
- [ ] Stripe keys added
- [ ] Cloudinary credentials added
- [ ] NEXTAUTH_URL set correctly

## 🚨 Common Issues & Solutions

### MongoDB Connection Error

\`\`\`
Solution: Verify connection string in .env.local
- Check username/password encoding (URL encode special chars)
- Whitelist your IP in MongoDB Atlas
- Ensure network connectivity
\`\`\`

### Payment Gateway Errors

\`\`\`
Solution: 
- Verify test/live mode keys match
- Check webhook URLs are publicly accessible
- Ensure webhook secrets match
\`\`\`

### TypeScript Errors

\`\`\`
Solution: Run type check
npm run type-check
\`\`\`

## 📚 Next Steps

1. ✅ Project setup complete
2. ⏭️ Step 2: Environment setup & configuration
3. ⏭️ Step 3: Database schema & models
4. ⏭️ Step 4: Auth system with multi-role support
5. ⏭️ Step 5: Protected routes & middleware
6. ⏭️ Step 6: Dashboard layouts
7. ⏭️ Step 7: Donation system integration

## 📖 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Razorpay Documentation](https://razorpay.com/docs/)
- [Stripe Documentation](https://stripe.com/docs)
- [Cloudinary Documentation](https://cloudinary.com/documentation)

## 🤝 Contributing

This is a production-grade project. Follow these guidelines:

- Use TypeScript everywhere
- Follow the established folder structure
- Write tests for new features
- Use meaningful commit messages
- Keep components reusable

## 📄 License

All rights reserved. This is a client project.

---

**Architecture built for scalability to millions of users.** ⚡
