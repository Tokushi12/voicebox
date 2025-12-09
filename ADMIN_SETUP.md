# VoiceBox Admin Setup

## Secret Admin Access Code

**Secret Code:** `VOICEBOX_ADMIN_2025`

## How to Create Admin Account

1. Go to the login page
2. Click **"Admin Login →"**
3. On the Admin Login page, click **"Register Admin Account"**
4. Enter the secret access code: `VOICEBOX_ADMIN_2025`
5. Fill in admin details:
   - First Name
   - Last Name
   - Admin ID Number (e.g., ADMIN001)
   - Password
6. Click **"Create Admin Account"**
7. Login with your new admin credentials

## Admin Features

- View all suggestions
- Search suggestions by title, description, or author
- Delete suggestions (with confirmation)
- Change admin password
- View statistics (total suggestions, filtered results)

## Security Notes

- The secret code is required to access admin registration
- Only users with userType = 'admin' can access the admin dashboard
- Change the secret code in `AdminSignupPage.jsx` line 10 for production use
- Admin accounts cannot be deleted through the normal UI

## Changing the Secret Code

Edit file: `src/components/AdminSignupPage.jsx`

```javascript
const SECRET_ACCESS_CODE = "YOUR_NEW_SECRET_CODE_HERE";
```

## Default Admin Account (if needed)

If you prefer to create a default admin account in the database:

```sql
INSERT INTO user_entity (first_name, last_name, id_number, user_type, user_password)
VALUES ('System', 'Administrator', 'ADMIN001', 'admin', 'admin123');
```

**Remember to change the password after first login!**
