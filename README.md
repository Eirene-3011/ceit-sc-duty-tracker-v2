# CEIT-SC Office Duty Tracker v2

A modern, production-ready web application for tracking student officer duties with real-time logging, automatic hours calculation, and comprehensive admin management. Built with React, Node.js, Express, and Supabase.

## Features

### Core Functionality
- ✅ **Officer Registration**: Register officers with full details (student number, name, committee, position, course/year/section, age, contact, address)
- ✅ **Duty Login/Logout**: Real-time duty tracking with automatic time recording
- ✅ **Password Protection**: Position-based password validation for AMBUSH, Vice Chairperson, Secretary General, and Assistant Secretary General
- ✅ **Automatic Hours Calculation**: System automatically calculates total duty hours
- ✅ **Duty Receipt**: Generate and download PDF receipts for completed duties
- ✅ **Real-time Dashboard**: Live view of ongoing and completed duties for the day
- ✅ **Admin Portal**: Secure admin dashboard with user management capabilities
- ✅ **Committee Management**: Track duties by 13 different committees
- ✅ **Officer Statistics**: View total officers and active duties at a glance
- ✅ **Committee Hours Report**: Filter and view committee hours by period (daily, weekly, monthly)

### Committees (13 Total)
1. Internal Affairs
2. External Affairs
3. Records and Documentation
4. Finance and Budget Management
5. Audit Planning and Risk Assessment
6. Operations and Implementation
7. Public Relations
8. Business Affairs and Procurement
9. Social and Environmental Awareness
10. Sports, Culture, and the Arts
11. Student Rights and Welfare
12. Council Officer
13. Others

### Positions (7 Total)
- Adviser
- President
- Chairperson
- Vice Chairperson
- Secretary General
- Assistant Secretary General
- AMBUSH

## Tech Stack

- **Frontend**: React 19 + TypeScript + Tailwind CSS 4
- **Backend**: Node.js + Express + tRPC
- **Database**: Supabase (PostgreSQL)
- **ORM**: Drizzle ORM
- **Authentication**: Manus OAuth (built-in)
- **Deployment**: Netlify (frontend) + Supabase (backend/database)

## Project Structure

```
ceit-sc-duty-tracker-v2/
├── client/
│   ├── src/
│   │   ├── pages/              # All page components
│   │   │   ├── Home.tsx        # Main dashboard
│   │   │   ├── AdminLogin.tsx  # Admin authentication
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── ManageUsers.tsx
│   │   │   ├── CommitteeHours.tsx
│   │   │   ├── OfficerProfile.tsx
│   │   │   └── DutyReceipt.tsx
│   │   ├── components/         # Reusable UI components
│   │   ├── lib/
│   │   │   └── trpc.ts        # tRPC client setup
│   │   ├── App.tsx            # Main router
│   │   └── main.tsx           # React entry point
│   ├── public/                # Static assets
│   └── index.html
├── server/
│   ├── routers.ts             # tRPC procedures
│   ├── db.ts                  # Database helpers
│   └── _core/                 # Framework internals
├── drizzle/
│   └── schema.ts              # Database schema
├── shared/
│   └── const.ts               # Shared constants
└── package.json
```

## Database Schema

### Officers Table
```sql
- id (int, primary key)
- studentNumber (varchar, unique)
- fullName (text)
- committee (varchar)
- position (varchar)
- courseYearSection (varchar)
- age (int)
- contactNumber (varchar, optional)
- address (text, optional)
- createdAt (timestamp)
- updatedAt (timestamp)
```

### Duty Logs Table
```sql
- id (int, primary key)
- studentNumber (varchar)
- fullName (text)
- committee (varchar)
- position (varchar)
- dutyDate (date)
- timeIn (time)
- timeOut (time, optional)
- totalHours (decimal)
- status (enum: 'Ongoing', 'Completed')
- createdAt (timestamp)
- updatedAt (timestamp)
```

## Admin Credentials

```
Username: AdminCEIT
Password: CSCoftheYear2026
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm/pnpm
- Supabase account (free tier available)
- Netlify account (optional, for deployment)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ceit-sc-duty-tracker-v2
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL=mysql://user:password@host:port/database
   
   # Authentication
   JWT_SECRET=your-jwt-secret-key
   VITE_APP_ID=your-manus-app-id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
   
   # Owner Info
   OWNER_OPEN_ID=your-owner-id
   OWNER_NAME=Your Name
   
   # Manus APIs
   BUILT_IN_FORGE_API_URL=https://api.manus.im
   BUILT_IN_FORGE_API_KEY=your-api-key
   VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
   VITE_FRONTEND_FORGE_API_KEY=your-frontend-api-key
   ```

4. **Set up the database**
   ```bash
   pnpm db:push
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## Usage Guide

### For Officers

1. **Register**: Click "Register" tab and fill in your details
2. **Login for Duty**: Enter your student number and password (if required)
3. **View Active Duties**: See real-time duty logs on the dashboard
4. **Logout**: Click "Logout" button to end duty and generate receipt
5. **Download Receipt**: Click "Receipt" button to download PDF proof

### For Admins

1. **Access Admin Portal**: Click "Admin Portal" button on home page
2. **Login**: Use credentials `AdminCEIT` / `CSCoftheYear2026`
3. **Create Officers**: Use the form on the dashboard to register new officers
4. **Manage Users**: Go to "Manage Users" to edit or delete officer records
5. **View Reports**: Check "Committee Hours" for duty hour statistics
6. **Filter Logs**: Use committee and date filters to view specific duty logs

## API Endpoints (tRPC Procedures)

### Officer Management
- `officer.register` - Register a new officer
- `officer.getByStudentNumber` - Get officer details
- `officer.getAll` - Get all officers
- `officer.update` - Update officer (admin only)
- `officer.delete` - Delete officer (admin only)

### Duty Management
- `duty.loginForDuty` - Start duty with time-in
- `duty.logoutFromDuty` - End duty with time-out
- `duty.getTodaysDutyLogs` - Get today's duty logs
- `duty.getById` - Get specific duty log
- `duty.getAll` - Get all duty logs with filters (admin only)

### Statistics
- `stats.getOfficerStats` - Get total officers and active duties
- `stats.getCommitteeStats` - Get committee statistics
- `stats.getCommitteeHours` - Get committee hours report (admin only)

### Admin
- `admin.login` - Admin authentication

## Deployment Guide

### Deploy to Netlify (Frontend)

1. **Build the project**
   ```bash
   pnpm build
   ```

2. **Connect to Netlify**
   - Push code to GitHub
   - Connect repository to Netlify
   - Set build command: `pnpm build`
   - Set publish directory: `dist`

3. **Set environment variables in Netlify**
   - Go to Site settings → Environment
   - Add all variables from `.env.local` prefixed with `VITE_`

### Deploy Backend (Node.js)

The backend can be deployed to:
- **Heroku** (free tier available)
- **Railway** (recommended)
- **Render**
- **Vercel** (serverless)

**Example with Railway:**

1. Create Railway account
2. Connect GitHub repository
3. Set environment variables
4. Deploy

### Database (Supabase)

1. Create Supabase project
2. Get connection string
3. Set `DATABASE_URL` environment variable
4. Run migrations: `pnpm db:push`

## Password Requirements

Password validation is required for these positions:
- AMBUSH
- Vice Chairperson
- Secretary General
- Assistant Secretary General

Default password for testing: `CSCoftheYear2026`

## Features Implemented

✅ Officer registration form  
✅ Duty login/logout functionality  
✅ Password validation for specific positions  
✅ Real-time duty tracking dashboard  
✅ Officer statistics  
✅ Committee statistics  
✅ Admin dashboard with authentication  
✅ User management (create, edit, delete)  
✅ Committee hours reporting  
✅ Officer profile page  
✅ Duty receipt generation  
✅ Responsive design  
✅ Glassmorphism UI with CEIT colors  

## Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check database credentials
- Ensure database is running and accessible

### Authentication Errors
- Clear browser cookies
- Check OAuth credentials
- Verify environment variables

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## Support & Maintenance

For issues or feature requests, please contact the development team.

## License

This project is proprietary to CEIT-SC.

---

**Version**: 2.0.0  
**Last Updated**: March 2026  
**Status**: Production Ready
