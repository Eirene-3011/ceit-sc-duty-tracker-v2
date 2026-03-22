# CEIT-SC Duty Tracker v2 - Development TODO

## Database & Backend Setup
- [x] Create Drizzle schema for officers and duty_logs tables
- [x] Push database migrations
- [x] Create database helper functions in server/db.ts

## Backend API (tRPC Procedures)
- [x] Officer registration (create officer)
- [x] Officer login for duty (create duty log)
- [x] Officer logout from duty (update duty log with time_out and total_hours)
- [x] Get today's duty logs (public)
- [x] Get officer statistics (total officers, active duties)
- [x] Get committee statistics
- [x] Admin authentication (login/logout)
- [x] Get all officers (admin only)
- [x] Get all duty logs with filtering (admin only)
- [x] Update officer (admin only)
- [x] Delete officer (admin only)
- [x] Get committee hours report (admin only)
- [ ] Export duty logs to CSV (admin only)
- [x] Get officer profile by student number

## Frontend - Public Pages
- [x] Home/Dashboard page with statistics
- [x] Officer login form component
- [x] Real-time duty logs table for today
- [x] Guidelines/instructions card
- [x] Admin portal link/navigation
- [x] Officer profile page

## Frontend - Admin Pages
- [x] Admin login page
- [x] Admin dashboard with duty logs table
- [x] Create officer form
- [x] Filter controls (committee, date, month, week)
- [ ] CSV export button
- [x] Manage users page with edit/delete actions
- [x] Committee hours report page
- [ ] User profile view (admin)

## Frontend - Styling & Design
- [x] Apply CEIT color scheme (#BF6013, #F4A441, #1C1C1C)
- [x] Implement glassmorphism card effects
- [x] Create responsive layout
- [x] Style forms with proper validation states
- [x] Create data tables with hover effects
- [x] Implement gradient backgrounds
- [x] Add animations and transitions

## Features - Core Functionality
- [x] Officer registration with all required fields
- [x] Duty login with password validation for specific positions
- [x] Duty logout with automatic hours calculation
- [x] Real-time duty duration tracking
- [x] Duty receipt generation (PDF format)
- [x] Committee-based filtering and reporting
- [x] Admin user management (CRUD)
- [ ] Session management for admin

## Features - Advanced
- [ ] Real-time updates for active duties
- [ ] Committee color coding system
- [ ] Statistics dashboard with charts
- [ ] Duty history per officer
- [ ] Committee hours aggregation

## Testing & Validation
- [ ] Write unit tests for duty hours calculation
- [ ] Write unit tests for admin authentication
- [ ] Write unit tests for officer registration
- [ ] Integration tests for duty log-in/out flow
- [ ] Test password validation logic
- [ ] Test committee filtering
- [ ] Test CSV export functionality

## Deployment & Documentation
- [ ] Create deployment guide (Netlify + Supabase)
- [ ] Document environment variables setup
- [ ] Create .env.example file
- [ ] Write README with installation instructions
- [ ] Package project as ZIP file
- [ ] Create admin credentials documentation

## UI/UX Polish
- [ ] Add loading states to all async operations
- [ ] Add error handling and user feedback
- [ ] Implement toast notifications
- [ ] Add empty states for tables
- [ ] Responsive design testing
- [ ] Cross-browser compatibility check
- [ ] Accessibility audit

## Committee Names (13 total)
- [x] Internal Affairs
- [x] External Affairs
- [x] Records and Documentation
- [x] Finance and Budget Management
- [x] Audit Planning and Risk Assessment
- [x] Operations and Implementation
- [x] Public Relations
- [x] Business Affairs and Procurement
- [x] Social and Environmental Awareness
- [x] Sports, Culture, and the Arts
- [x] Student Rights and Welfare
- [x] Council Officer
- [x] Others

## Positions
- [x] Adviser
- [x] President
- [x] Chairperson
- [x] Vice Chairperson
- [x] Secretary General
- [x] Assistant Secretary General
- [x] AMBUSH

## Admin Credentials
- [x] Username: AdminCEIT
- [x] Password: CSCoftheYear2026
- [x] Password-required positions: AMBUSH, Vice Chairperson, Secretary General, Assistant Secretary General
