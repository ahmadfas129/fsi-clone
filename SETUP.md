# FinScrecyInx - Setup Guide

## Quick Start

Follow these steps to get the FSI clone running on your local machine:

### 1. Install Dependencies

```bash
cd "d:\Muaz websites\new 13 websites\fsi-clone"
npm install
```

### 2. Create Environment File

Create a `.env.local` file in the project root:

```bash
copy .env.example .env.local
```

Then edit `.env.local` and update the following:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
DATABASE_URL=./database/fsi.db
STRIPE_SECRET_KEY=your-stripe-secret-key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

**Note**: Stripe keys are already configured in the `.env.local` file for testing.

To generate a secure `NEXTAUTH_SECRET`:
- On Windows PowerShell: `[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))`
- Or use any random 32+ character string

### 3. Initialize the Database

```bash
npm run db:init
```

This will create the SQLite database with sample data including:
- 15 countries with FSI rankings
- 3 news articles
- Sample country indicators

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Authentication System
- **Sign Up**: `/signup` - Create a new account
- **Login**: `/login` - Sign in with credentials
- **Dashboard**: `/dashboard` - Protected page (requires login)
- **Logout**: Click "Sign out" in the header

### Admin System
- **Admin Login**: `/admin-login` - Secure admin access (yellow button in navbar)
  - **Email**: admin@finscrecyinx.com
  - **Password**: @Abc123456
- **Admin Dashboard**: `/admin/dashboard` - Full admin control panel with:
  - User management
  - Country data management
  - Content editor
  - Analytics
  - Subscription management
  - System settings

### Public Pages
- **Homepage**: `/` - Hero section, top 10 countries, methodology, latest updates
- **Full List**: `/full-list` - Complete ranking of all 15 jurisdictions
- **Country Profiles**: `/country-profiles` - Browse all countries
- **Country Detail**: `/country/[code]` - Detailed view (e.g., `/country/US`)
- **Indicator Profiles**: `/indicator-profiles` - View all 20 Key Financial Secrecy Indicators
- **Latest Updates**: `/latest-updates` - News and announcements
- **Download Data**: `/download-data` - Access FSI datasets and API
- **About**: `/about` - Information about the FSI
- **Citations**: `/citations` - How the FSI data is used
- **FAQ**: `/faq` - Frequently asked questions
- **Pricing**: `/pricing` - Subscription plans with Stripe integration

### Stripe Payment Integration
- **Free Plan**: Access to public data
- **Professional Plan**: $49/month or $470/year - API access, historical data
- **Enterprise Plan**: $199/month or $1910/year - Unlimited access, dedicated support
- Payment processing via Stripe Checkout
- Success page with confirmation
- Automatic subscription management

### Navigation Features
- **Language Selector**: 20 languages in dropdown menu
- **Mobile Responsive**: Full mobile menu support
- **Admin Button**: Quick access to admin panel (visible to all users)

## Database Structure

The SQLite database (`database/fsi.db`) contains:

### Tables
1. **users** - User accounts for authentication
2. **countries** - FSI jurisdiction rankings
3. **news** - News articles and updates
4. **country_indicators** - Detailed indicators for each country

### Sample Data
- 15 countries ranked from USA (#1) to France (#15)
- 3 news articles about financial secrecy
- Country indicators for top jurisdictions

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first styling
- **NextAuth.js**: Authentication
- **SQLite**: Database (better-sqlite3)
- **bcryptjs**: Password hashing
- **Lucide React**: Icons

## Project Structure

```
fsi-clone/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Homepage
│   │   ├── login/        # Login page
│   │   ├── signup/       # Signup page
│   │   ├── dashboard/    # Protected dashboard
│   │   ├── full-list/    # Complete country list
│   │   ├── country/      # Country detail pages
│   │   ├── about/        # About page
│   │   ├── citations/    # Citations page
│   │   ├── faq/          # FAQ page
│   │   └── api/          # API routes
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── SessionProvider.tsx
│   ├── lib/              # Utilities
│   │   ├── auth.ts       # NextAuth configuration
│   │   ├── db.ts         # Database functions
│   │   └── utils.ts      # Helper functions
│   └── types/            # TypeScript types
├── database/             # SQLite database
│   ├── schema.sql        # Database schema
│   └── fsi.db           # Database file (created on init)
├── scripts/              # Utility scripts
│   └── init-db.js        # Database initialization
└── public/               # Static assets
```

## Common Tasks

### Add a New Country

Edit `database/schema.sql` and add a new INSERT statement:

```sql
INSERT OR IGNORE INTO countries (name, code, rank, secrecy_score, global_scale_weight, fsi_value, description) VALUES
('New Country', 'NC', 16, 55.0, 1.5, 82, 'Description of the country.');
```

Then re-initialize the database: `npm run db:init`

### Add a News Article

Similar process - edit `database/schema.sql`:

```sql
INSERT OR IGNORE INTO news (title, excerpt, content, link) VALUES
('Article Title', 'Short excerpt...', 'Full content...', 'https://example.com');
```

### Create a Test User

Visit `/signup` and create an account, or add directly to the database using SQL.

## Troubleshooting

### "Cannot find module" errors
Run `npm install` to install all dependencies.

### Database not found
Run `npm run db:init` to create the database.

### Authentication not working
1. Check that `.env.local` exists with a valid `NEXTAUTH_SECRET`
2. Restart the dev server after creating `.env.local`

### Port 3000 already in use
Either stop the other service or change the port:
```bash
npm run dev -- -p 3001
```

## Production Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables

For production, ensure you:
1. Generate a strong `NEXTAUTH_SECRET`
2. Update `NEXTAUTH_URL` to your production domain
3. Use appropriate database path or migrate to PostgreSQL/MySQL

### Security Considerations

- Change the `NEXTAUTH_SECRET` to a secure random value
- Use HTTPS in production
- Implement rate limiting on API routes
- Add CSRF protection
- Consider using a production database (PostgreSQL, MySQL)

## License

This is an educational project cloning the design of fsi.taxjustice.net.
