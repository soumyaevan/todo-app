# Todo App

A modern, full-stack todo application built with Next.js, React, and PostgreSQL. Features secure user authentication (email/password and Google OAuth), real-time todo management, and a polished dark/light mode UI.

![Next.js](https://img.shields.io/badge/Next.js-16.1.4-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61dafb?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?style=flat-square&logo=postgresql)
![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-06a645?style=flat-square)

---

## 🎯 Use Case

This application is designed for users who want a simple, secure way to manage their daily tasks online. It provides:

- **Personal task management** - Create, organize, and track your todos
- **Multiple authentication methods** - Sign up with email/password or Google
- **User-specific data** - Todos are private and tied to your account
- **Email notifications** - Verification and password reset emails
- **Cross-device access** - Access your todos from any device with an internet connection
- **Dark/Light theme** - Work comfortably in any lighting environment

---

## 🛠 Tech Stack

### Frontend

| Technology       | Version | Purpose                                                         |
| ---------------- | ------- | --------------------------------------------------------------- |
| **Next.js**      | 16.1.4  | React framework with App Router, server actions, and API routes |
| **React**        | 19.2.3  | UI library with concurrent rendering and suspense               |
| **TypeScript**   | 5.x     | Type safety and developer experience                            |
| **Tailwind CSS** | 4.x     | Utility-first CSS framework                                     |
| **Radix UI**     | Latest  | Unstyled component primitives                                   |
| **shadcn/ui**    | Latest  | Pre-built components on top of Radix                            |
| **Sonner**       | Latest  | Toast notifications                                             |
| **next-themes**  | Latest  | Dark/light mode management                                      |

### Backend

| Technology      | Version | Purpose                                                 |
| --------------- | ------- | ------------------------------------------------------- |
| **Drizzle ORM** | 0.45.1  | Type-safe database access with migrations               |
| **PostgreSQL**  | Latest  | Relational database                                     |
| **Better Auth** | 1.4.17  | Authentication system (email/password, OAuth, sessions) |
| **Zod**         | 4.3.5   | Schema validation for forms and API data                |

### External Services

| Service          | Purpose                                                     |
| ---------------- | ----------------------------------------------------------- |
| **Postmark**     | Transactional email delivery (verification, password reset) |
| **Google OAuth** | Social authentication provider                              |

---

## ✨ Features

### Authentication

- ✅ Email/password registration with email verification
- ✅ Secure login with session-based authentication
- ✅ Google OAuth 2.0 social login
- ✅ Password reset workflow via email
- ✅ User profile display in navigation
- ✅ Logout functionality with session cleanup

### Todo Management

- ✅ Create new todos with text input
- ✅ View all your todos on the dashboard
- ✅ Mark todos as complete/incomplete
- ✅ Edit todo text
- ✅ Delete todos
- ✅ Todos persist per user account

### User Experience

- ✅ Dark/light theme toggle with system preference detection
- ✅ Responsive design for mobile, tablet, and desktop
- ✅ Real-time form validation with error messages
- ✅ Toast notifications for feedback
- ✅ Loading states on buttons and forms
- ✅ Intuitive navigation with user info in header

### Security

- ✅ Password hashing and secure storage
- ✅ Session-based authentication with cookies
- ✅ Server-side authorization on all actions
- ✅ Email verification required before login
- ✅ Protected routes with automatic redirects
- ✅ CSRF protection via Better Auth

---

## 📁 Project Structure

```
todo-app/
├── app/                              # Next.js App Router
│   ├── api/auth/[...all]/route.ts   # Better Auth endpoint handler
│   ├── actions/todoAction.ts         # Server actions for todos
│   ├── dashboard/page.tsx            # Main todo management page
│   ├── sign-up/page.tsx              # Registration page
│   ├── request-reset-password/       # Password reset request
│   ├── reset-password/               # Password reset completion
│   ├── layout.tsx                    # Root layout with providers
│   ├── page.tsx                      # Login page (home)
│   └── globals.css                   # Global Tailwind styles
│
├── components/                       # Reusable React components
│   ├── ui/                          # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── field.tsx
│   │   └── ...
│   ├── login-form.tsx               # Email/password + Google OAuth
│   ├── signup-form.tsx              # Registration form
│   ├── PasswordResetForm.tsx         # Password reset
│   ├── nav-bar.tsx                  # Navigation header
│   ├── theme-toggle-button.tsx      # Dark/light mode toggle
│   ├── todos.tsx                    # Todo list manager
│   ├── todo.tsx                     # Individual todo item
│   └── addTodo.tsx                  # Add new todo input
│
├── db/                              # Database layer
│   ├── schema.ts                    # Drizzle ORM schema
│   ├── db.ts                        # Database connection
│   └── migrations/                  # Drizzle migrations
│
├── lib/                             # Utilities and configuration
│   ├── auth.ts                      # Better Auth server config
│   ├── auth-client.ts               # Better Auth client hooks
│   ├── schemas.ts                   # Zod validation schemas
│   ├── email/sendEmail.ts           # Postmark integration
│   └── utils.ts                     # Common utilities
│
├── types/
│   └── todoTypes.ts                 # TypeScript interfaces
│
├── public/                          # Static assets
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── next.config.ts                   # Next.js config
├── drizzle.config.ts                # Drizzle config
└── components.json                  # shadcn/ui config
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Google OAuth credentials
- Postmark API token

### Installation

1. **Clone and install dependencies**

   ```bash
   git clone <repository>
   cd todo-app
   npm install
   ```

2. **Setup environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in your `.env.local`:

   ```env
   # Database
   DATABASE_URL=postgresql://user:password@localhost:5432/todo_db

   # Authentication
   BETTER_AUTH_SECRET=your-secret-key-here
   BETTER_AUTH_URL=http://localhost:3000

   # Google OAuth
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret

   # Email Service
   POSTMARK_CLIENT_ID=your-postmark-token
   ```

3. **Setup database**

   ```bash
   npm run db:push      # Push schema to database
   npm run db:migrate   # Run migrations
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Authentication Flow

### Sign Up

```
User fills signup form
        ↓
Zod validates input (name, email, password)
        ↓
Better Auth creates account (hashed password in account table)
        ↓
Verification email sent via Postmark
        ↓
User clicks verification link
        ↓
Account marked as verified (email_verified = true)
        ↓
User can now login
```

### Login

```
User enters email/password
        ↓
Better Auth validates credentials
        ↓
Session created in database
        ↓
Cookie set in response
        ↓
User redirected to dashboard
```

### Google OAuth

```
User clicks "Login with Google"
        ↓
Redirected to Google consent screen
        ↓
User grants permissions
        ↓
Google redirects back with authorization code
        ↓
Better Auth exchanges code for tokens
        ↓
User account created if new, or linked if existing
        ↓
Session established
        ↓
User redirected to dashboard
```

### Password Reset

```
User clicks "Forgot password"
        ↓
Enters email on request form
        ↓
Better Auth generates token (stored in verification table)
        ↓
Reset link emailed via Postmark
        ↓
User clicks link with token
        ↓
Token validated on /reset-password page
        ↓
User enters new password (validated with Zod)
        ↓
Password updated in database
        ↓
User redirected to login
```

---

## 🎨 Styling & Theme

- **Framework**: Tailwind CSS 4.x with CSS variables
- **Colors**: oklch() color space for better color perception
- **Components**: shadcn/ui with Radix UI primitives
- **Theme Provider**: next-themes with system preference detection
- **Dark Mode**: CSS custom properties for seamless switching

---

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server (localhost:3000)
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Database
npm run db:push          # Push schema changes to database
npm run db:migrate       # Run migrations
npm run db:generate      # Generate migration files
npm run db:studio        # Open Drizzle Studio (visual DB editor)
```

---

## 🌐 Deployment

This app is ready for production deployment on:

- **Vercel** - Recommended for Next.js
- **Netlify** - With serverless functions
- **Docker** - Containerized deployment
- **Traditional servers** - Node.js hosting

### Environment Variables for Production

Ensure all environment variables are set in your hosting platform:

- `DATABASE_URL` - PostgreSQL connection string
- `BETTER_AUTH_SECRET` - Secure random string (min 32 chars)
- `BETTER_AUTH_URL` - Your production domain
- `GOOGLE_CLIENT_ID` - Update OAuth redirect URI
- `GOOGLE_CLIENT_SECRET`
- `POSTMARK_CLIENT_ID`

---

## 📝 Form Validation

The app uses **Zod** for robust schema validation:

### Sign Up Form

- Name: min 1 character, required
- Email: valid email format, required
- Password: min 8 characters, required
- Confirm Password: must match password

### Login Form

- Email: valid format, required
- Password: required

### Password Reset

- Email: valid format, required
- New Password: min 8 characters, required
- Confirm Password: must match new password

---

## 🐛 Error Handling

- **Client errors**: Displayed inline under form fields via Zod validation
- **Server errors**: Caught and shown as toast notifications
- **Auth errors**: Redirects to login page if session invalid
- **Database errors**: Logged server-side, generic error shown to user

---

## 🔒 Security Considerations

✅ **Implemented**

- Password hashing with Better Auth
- Session validation on all server actions
- Email verification before account activation
- CSRF protection via Better Auth
- Secure cookie handling
- Environment variables for secrets
- Server-side authorization checks

⚠️ **For Production**

- Enable HTTPS only (secure cookies)
- Set strong `BETTER_AUTH_SECRET` (min 32 random characters)
- Configure CORS if needed
- Set rate limiting on auth endpoints
- Regular dependency updates
- Database connection pooling

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Better Auth Docs](https://better-auth.js.org/)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Zod Documentation](https://zod.dev/)

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and pull requests.
