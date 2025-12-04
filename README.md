# FinScrecyInx

A full production-ready financial secrecy index website built with Next.js 14, TypeScript, Tailwind CSS, and SQLite.

## Features

- 🎨 Complete UI clone of fsi.taxjustice.net
- 🔐 Full authentication system (login, signup, protected routes)
- 📊 Country rankings and profiles
- 📰 News and updates section
- 🗄️ SQLite database
- 🔒 NextAuth.js for authentication
- 🎯 TypeScript for type safety
- 💨 Tailwind CSS for styling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone this repository
2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
cp .env.example .env.local
```

4. Update `.env.local` with your configuration:
   - Generate a secret key: `openssl rand -base64 32`
   - Update `NEXTAUTH_SECRET` with the generated key

5. Initialize the database:

```bash
npm run db:init
```

6. Run the development server:

```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
fsi-clone/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── api/               # API routes
│   │   ├── login/             # Login page
│   │   ├── signup/            # Signup page
│   │   ├── dashboard/         # Protected dashboard
│   │   └── ...                # Other pages
│   ├── components/            # React components
│   ├── lib/                   # Utilities and configurations
│   └── types/                 # TypeScript type definitions
├── database/                  # SQLite database
├── scripts/                   # Database initialization scripts
└── public/                    # Static assets
```

## Authentication

The application includes a complete authentication system:

- **Sign up**: Create a new account with email and password
- **Login**: Authenticate with credentials
- **Protected Routes**: Dashboard and profile pages require authentication
- **Secure Passwords**: Passwords are hashed using bcryptjs

## Database Schema

The SQLite database includes tables for:

- Users (authentication)
- Countries (FSI rankings)
- News/Updates
- Country indicators

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **NextAuth.js**: Authentication library
- **SQLite**: Lightweight database
- **better-sqlite3**: Synchronous SQLite client
- **bcryptjs**: Password hashing
- **Lucide React**: Icon library

## License

This is a clone project for educational purposes.
