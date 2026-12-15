# AgentForge Authentication System (MERN)

Full-stack authentication system with an AgentForge-branded dark UI. The backend provides JWT auth (access + refresh rotation), Google OAuth, email verification/reset flows, MFA, session management, and role-based access control. The frontend is a React + TypeScript (Vite) app that consumes the existing API.

> Note: This README reflects the current codebase. The UI was built to match the AgentForge auth spec; backend behavior is the source of truth for API responses.

## Features

### Authentication
- Email/password registration and login
- JWT access token (short-lived, stored in memory/session storage for Authorization header) + refresh token (httpOnly cookie)
- Refresh token rotation with reuse detection (hashed refresh tokens stored in DB)
- Silent session restore on app load (`GET /api/auth/me`)
- Logout (current session) and logout from all devices
- Google OAuth 2.0 (Passport redirect flow)
- Email verification (`/verify-email/:token`)
- Forgot password + reset password
- Change password (authenticated)

### Security / Platform
- Role-based access control: `user`, `moderator`, `admin` (server-enforced)
- Rate limiting on auth/login/forgot-password endpoints
- Helmet security headers + CORS with credentials
- Zod request validation middleware
- MFA (TOTP) endpoints (setup/verify/disable/regenerate backup codes/challenge)
- Session endpoints (list/revoke/revoke-all-others)

### Frontend UI (AgentForge)
- Dark, technical AgentForge auth design (grid + glow, corner-ticked cards, Inter/Inter Tight/JetBrains Mono)
- Login / Register segmented mode switch (email carry-over)
- Password show/hide, caps-lock warning, strength meter + live checklist (register/reset)
- Accessible form validation (blur + submit + live revalidate after touch), inline field errors, form-level alerts
- Generic auth errors (no email enumeration in UI copy for login/forgot-password)
- Route protection: `ProtectedRoute`, `GuestRoute`, `RoleRoute` + friendly 403 page
- Session-expired dialog trigger on protected 401 responses
- Responsive layout (desktop split panel, mobile stacked) and `prefers-reduced-motion` support

## Tech Stack

**Client (`client/`)**
- React 19 + TypeScript + Vite
- React Router v7
- Redux Toolkit + React Redux
- Axios (API client, `withCredentials: true`)
- Tailwind CSS (present) + custom auth CSS (`src/styles/auth.css`)

**Server (`server/`)**
- Node.js + Express 5 + TypeScript
- MongoDB + Mongoose
- JWT (`jsonwebtoken`) + bcryptjs
- Passport Google OAuth 2.0
- Zod validation, Helmet, express-rate-limit
- Nodemailer (email), Speakeasy + QRCode (MFA)

## Project Structure

```text
Authentication-System/
├── client/                      # React + TS (Vite) frontend
│   ├── src/
│   │   ├── api/                 # axios instance + auth API helpers
│   │   ├── components/
│   │   │   ├── auth/            # AuthShell, BrandPanel, fields, dialogs, toast
│   │   │   └── routing/         # ProtectedRoute, GuestRoute, RoleRoute
│   │   ├── hooks/               # useAuth
│   │   ├── pages/
│   │   │   ├── auth/            # Login, Register, ForgotPassword, ResetPassword, VerifyEmail
│   │   │   ├── Dashboard.tsx
│   │   │   ├── AdminPanel.tsx
│   │   │   ├── Forbidden.tsx
│   │   │   └── Unauthorized.tsx
│   │   ├── store/               # Redux store + auth slice
│   │   ├── styles/              # auth.css (AgentForge design tokens/styles)
│   │   ├── types/
│   │   ├── utils/               # validators
│   │   └── main.tsx             # app routes + session bootstrap
│   └── .env                     # VITE_API_URL (local)
├── server/                      # Express + TS backend
│   ├── src/
│   │   ├── config/              # env/config
│   │   ├── controllers/         # auth/mfa/session controllers
│   │   ├── middleware/          # auth, validation, rate limits
│   │   ├── models/              # User model
│   │   ├── routes/              # auth.routes, mfa.routes, session.routes
│   │   ├── services/            # auth/token/email/mfa/session services
│   │   ├── validators/          # zod schemas
│   │   └── index.ts             # server entry
│   └── .env.example
└── README.md
```

## Setup

### Prerequisites
- Node.js (LTS recommended)
- MongoDB (local) or MongoDB Atlas

### 1) Install dependencies

```bash
cd client
npm install

cd ../server
npm install
```

### 2) Configure environment variables

**Client** (`client/.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

**Server** (`server/.env`): copy from `server/.env.example` and fill values.
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/auth-system
CLIENT_URL=http://localhost:5173
ACCESS_TOKEN_SECRET=generate-a-long-random-secret
REFRESH_TOKEN_SECRET=generate-a-different-long-random-secret
GOOGLE_CLIENT_ID=from-google-cloud-console
GOOGLE_CLIENT_SECRET=from-google-cloud-console
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
```

Notes:
- Use long random secrets for JWTs (e.g. `openssl rand -base64 32`).
- In Google Cloud Console, create an OAuth 2.0 Web Client and add the callback URL above as an authorized redirect URI.
- SMTP is required for verification/reset emails.

### 3) Run the app (development)

Start MongoDB (if local), then run:

```bash
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm run dev
```

- Client: `http://localhost:5173`
- Server: `http://localhost:5000`

## Scripts

### Client (`client/`)
- `npm run dev` - start Vite dev server
- `npm run build` - typecheck + production build
- `npm run lint` - run oxlint
- `npm run preview` - preview production build

### Server (`server/`)
- `npm run dev` - start server with ts-node-dev
- `npm run build` - compile TypeScript
- `npm run start` - run compiled server
- `npm run lint` - run oxlint

## API Overview (Current Backend)

Base URL: `/api`

### Auth (`/api/auth`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/register` | Public | Register user (sends verification email) |
| POST | `/login` | Public | Login, sets refresh cookie; may return MFA challenge |
| POST | `/refresh` | Refresh cookie | Rotate refresh token and return access token/user |
| POST | `/logout` | Public (cookie-aware) | Logout current session / clear refresh cookie |
| POST | `/logout-all` | Bearer access token | Revoke all refresh tokens for user |
| GET | `/me` | Bearer access token | Current user profile |
| GET | `/verify-email/:token` | Public | Verify email token |
| POST | `/forgot-password` | Public | Send reset email (generic response) |
| POST | `/reset-password/:token` | Public | Reset password (invalidates sessions) |
| POST | `/change-password` | Bearer access token | Change password |
| GET | `/google` | Public | Start Google OAuth |
| GET | `/google/callback` | Public | OAuth callback, sets refresh cookie, redirects to client |

### MFA (`/api/auth/mfa` / mounted as `/api/auth/mfa`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/status` | Bearer | MFA status |
| POST | `/setup` | Bearer | Start MFA setup (secret/QR/backup codes) |
| POST | `/verify` | Bearer | Verify/enable MFA |
| POST | `/disable` | Bearer | Disable MFA |
| POST | `/regenerate-backup` | Bearer | Regenerate backup codes |
| POST | `/challenge` | Public | Complete MFA login challenge |

### Sessions (`/api/auth/sessions`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/` | Bearer | List sessions |
| DELETE | `/:sessionId` | Bearer | Revoke a session |
| DELETE | `/` | Bearer | Revoke all other sessions |

### Example protected admin endpoint
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/admin/users` | Bearer + `admin` role | List users (example route) |

## Frontend Routes

| Path | Access | Purpose |
|---|---|---|
| `/login` | Guest only | Sign in |
| `/register` | Guest only | Create account |
| `/forgot-password` | Guest only | Request password reset |
| `/reset-password/:token` | Guest only | Set new password |
| `/verify-email/:token` | Public | Verify email token |
| `/dashboard` | Authenticated (`user/moderator/admin`) | Protected app page |
| `/admin` | Authenticated (`admin`) | Admin-only page |
| `/forbidden` | Public | 403 page |
| `/unauthorized` | Public | 401 page |

## Auth Flow (Current Implementation)

1. User logs in/registers via frontend form.
2. Server validates request (Zod) and authenticates/creates user.
3. Server sets refresh token in an httpOnly cookie (`/api/auth` path) and returns access token + user (or MFA challenge).
4. Frontend stores access token (session storage) and hydrates user state via `/api/auth/me`.
5. Axios attaches `Authorization: Bearer <token>` on requests.
6. Protected UI routes check Redux auth state; admin routes also check role.
7. On protected `401` responses, frontend triggers a session-expired dialog and returns user to login.

## Security Notes / Known Gaps

- Access token is currently stored in `sessionStorage` (for the existing app flow). A stricter approach is in-memory only + silent refresh interceptor.
- The client includes a "Resend verification" UI action, but the backend currently does **not** expose a `/api/auth/resend-verification` route. The UI handles this gracefully with a generic message.
- Login does not currently block unverified users in backend logic (it returns tokens unless MFA is required), so the frontend's "verify email to continue" (403) branch depends on backend enforcement if you choose to add it.
- Do not commit secrets (`.env`) or generated folders (`client/dist`, `server/dist`, `node_modules`).

## Manual Test Checklist

1. Register a new user and confirm validation + success redirect to login.
2. Login with wrong password (generic error, password cleared/focused).
3. Login with correct credentials and confirm redirect to dashboard/admin by role.
4. Reload page while logged in (session restore via `/me`).
5. Open protected route while logged out (redirect to login, then return to intended page).
6. Login as normal user and open `/admin` (should show 403/Forbidden page).
7. Forgot password flow shows same confirmation for known/unknown emails.
8. Reset password with valid/invalid token.
9. Verify email link success/failure states.
10. Trigger expired session/401 on protected request and confirm session-expired dialog.
11. Logout and confirm session is cleared.

## Development Notes

- Frontend source is TypeScript (`.tsx`), not JSX.
- This repo currently contains the client app as an untracked/embedded folder in some setups; commit carefully and avoid generated/secret files.
- If you want stricter production hardening next: add refresh-interceptor retry queue, in-memory access token only, CSRF strategy (if needed), email resend endpoint, and verified-email enforcement policy.