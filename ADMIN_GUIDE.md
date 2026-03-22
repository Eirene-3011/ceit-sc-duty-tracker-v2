# CEIT-SC Duty Tracker v2 - Admin Guide

Complete guide for administrators managing the duty tracking system.

## Admin Credentials

```
Username: AdminCEIT
Password: CSCoftheYear2026
```

⚠️ **IMPORTANT**: Change these credentials immediately after first login in a production environment.

---

## Admin Portal Access

1. Go to the main dashboard
2. Click **"Admin Portal"** button (top-right)
3. Enter credentials:
   - Username: `AdminCEIT`
   - Password: `CSCoftheYear2026`
4. Click **"Login"**

---

## Admin Dashboard Overview

The admin dashboard displays:
- **Total Officers**: Count of all registered officers
- **Active Duties**: Count of ongoing duties for today
- **Create Officer Form**: Quick registration form
- **Duty Logs Table**: Real-time view of all duty logs
- **Filter Controls**: Filter by committee and date

---

## Managing Officers

### Create New Officer

1. Go to **Admin Dashboard**
2. Fill in the "Create Officer" form:
   - Full Name *
   - Student Number *
   - Committee *
   - Position *
   - Course/Year/Section *
   - Age *
   - Contact Number (optional)
   - Address (optional)
3. Click **"Create Officer"**
4. Confirmation message will appear

### View Officer Profile

1. Go to **Manage Users**
2. Find officer in the list
3. Click on officer name to view full profile
4. Profile shows:
   - Personal information
   - Committee and position
   - Contact details
   - Member since date

### Edit Officer Details

1. Go to **Manage Users**
2. Find officer in the list
3. Click **"Edit"** button (if available)
4. Update information
5. Click **"Save"**

### Delete Officer

1. Go to **Manage Users**
2. Find officer to delete
3. Click **"Delete"** button
4. Confirm deletion
5. Officer record is permanently removed

### Filter Officers

1. Go to **Manage Users**
2. Use "Filter by Committee" dropdown
3. Select committee to view only those officers
4. Select "All Committees" to reset filter

---

## Managing Duty Logs

### View Duty Logs

1. Go to **Admin Dashboard**
2. Scroll to "Duty Logs" section
3. View all duty logs with:
   - Officer name
   - Committee and position
   - Time in/out
   - Total hours
   - Current status (Ongoing/Completed)

### Filter Duty Logs

**By Committee:**
1. Use "Committee" dropdown
2. Select specific committee
3. Table updates automatically

**By Date:**
1. Use "Date" input field
2. Select date
3. Table updates automatically

**By Multiple Criteria:**
1. Combine committee and date filters
2. Both filters work together

### Export Duty Logs

Currently available in dashboard view. Future feature: CSV export.

---

## Committee Management

### View Committee Statistics

1. Go to **Committee Hours** page
2. See all committees with:
   - Committee name
   - Number of officers
   - Total hours worked

### Filter Committee Hours

1. Go to **Committee Hours** page
2. Select "Filter Type":
   - **All Time**: Total hours from all time
   - **Daily**: Hours for specific date
   - **Weekly**: Hours for specific week
   - **Monthly**: Hours for specific month
3. If not "All Time", select date/week/month
4. Statistics update automatically

### Analyze Committee Performance

- Compare hours across committees
- Identify high-performing committees
- Track seasonal trends
- Plan resource allocation

---

## Duty Log Management

### Monitor Active Duties

1. Check **Admin Dashboard** for "Active Duties" count
2. View ongoing duties in the logs table
3. Status shows as "Ongoing" in green

### Track Completed Duties

1. View duty logs table
2. Look for "Completed" status in gray
3. Completed duties show:
   - Time in and time out
   - Total hours calculated
   - Date completed

### Generate Reports

1. Go to **Committee Hours** page
2. Select desired filters
3. View committee statistics
4. Take screenshots or notes for reporting

---

## System Maintenance

### Database Backups

- Automatic backups: Enabled (Supabase)
- Backup frequency: Daily
- Retention: 30 days
- Manual backup: Available in Supabase dashboard

### Monitor System Health

1. Check application logs
2. Monitor database performance
3. Review error reports
4. Monitor user activity

### Troubleshooting

**Issue**: Can't login to admin portal
- Clear browser cookies
- Verify credentials
- Check if account is locked

**Issue**: Officer registration fails
- Check all required fields are filled
- Verify student number is unique
- Check database connection

**Issue**: Duty logs not updating
- Refresh page
- Check database connection
- Verify server is running

---

## Password Requirements

### Positions Requiring Password

These positions require password entry during duty login:
- **AMBUSH**
- **Vice Chairperson**
- **Secretary General**
- **Assistant Secretary General**

### Default Password

For testing and initial setup:
```
CSCoftheYear2026
```

### Change Password

To change the password for protected positions:
1. Update in `server/routers.ts`
2. Change `DEFAULT_PASSWORD` constant
3. Redeploy application
4. Notify officers of new password

---

## Committee Reference

### 13 Committees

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

---

## Officer Positions

### 7 Positions

1. **Adviser** - Faculty advisor
2. **President** - Organization president
3. **Chairperson** - Committee chair
4. **Vice Chairperson** - Committee vice chair (password required)
5. **Secretary General** - General secretary (password required)
6. **Assistant Secretary General** - Assistant secretary (password required)
7. **AMBUSH** - Special position (password required)

---

## Reports & Analytics

### Available Reports

1. **Officer Statistics**
   - Total officers registered
   - Active duties today
   - Officers by committee

2. **Committee Hours Report**
   - Hours by committee
   - Period-based filtering
   - Trend analysis

3. **Duty Log Report**
   - All duty logs
   - Filterable by date/committee
   - Status tracking

### Generate Reports

1. Navigate to relevant section
2. Apply desired filters
3. Take screenshot or export data
4. Create report document

---

## Security Best Practices

### Account Security
- ✅ Change default admin password
- ✅ Use strong password (12+ characters)
- ✅ Don't share credentials
- ✅ Log out when finished

### Data Security
- ✅ Regular backups enabled
- ✅ HTTPS encryption enabled
- ✅ Database access restricted
- ✅ Audit logs available

### Access Control
- ✅ Admin-only pages protected
- ✅ Password validation on login
- ✅ Session timeout after inactivity
- ✅ Role-based access control

---

## Common Tasks

### Daily Tasks
- [ ] Check active duties count
- [ ] Monitor new officer registrations
- [ ] Review duty logs for anomalies
- [ ] Verify all duties logged properly

### Weekly Tasks
- [ ] Generate committee hours report
- [ ] Review officer statistics
- [ ] Check system performance
- [ ] Backup database

### Monthly Tasks
- [ ] Analyze committee performance
- [ ] Review duty trends
- [ ] Update officer information
- [ ] Archive old duty logs

---

## FAQ

**Q: How do I reset the admin password?**
A: Contact the development team to update credentials in the system.

**Q: Can I delete a duty log?**
A: Currently, duty logs cannot be deleted (for audit purposes). Contact support if needed.

**Q: How are duty hours calculated?**
A: Hours = (Time Out - Time In) / 60 minutes. Calculated automatically.

**Q: What if an officer forgets their password?**
A: Only certain positions require passwords. Others can login with just student number.

**Q: Can I export duty logs to Excel?**
A: CSV export feature coming soon. Currently available via screenshots.

**Q: How long are duty logs kept?**
A: All logs are kept indefinitely for audit purposes.

---

## Support

For technical issues or questions:
- Contact: development team
- Email: support@example.com
- Phone: +1-XXX-XXX-XXXX

---

**Version**: 2.0.0  
**Last Updated**: March 2026  
**Status**: Production Ready
