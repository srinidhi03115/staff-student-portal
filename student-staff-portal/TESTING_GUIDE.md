# Testing Guide - Student-Staff Portal

## ✅ Server Status
```
✓ Backend running on http://127.0.0.1:5000
✓ Database initialized with 15 pre-seeded accounts
✓ CORS enabled for all origins
✓ All API endpoints operational
```

---

## 🔐 Test Login Credentials

### Primary Test Accounts
| Email | Password | Department |
|-------|----------|------------|
| `alice@example.com` | `pass123` | Computer Science |
| `bob@example.com` | `bobsecure` | Electrical |
| `priya@example.com` | `priya123` | Business |

### All 15 Pre-seeded Accounts
```
1. alice@example.com / pass123
2. bob@example.com / bobsecure
3. priya@example.com / priya123
4. arun@example.com / arun@123
5. sophie@example.com / sophie456
6. ravi@example.com / ravi7890
7. emma@example.com / emma123
8. vikram@example.com / vikram@1
9. anjali@example.com / anjali999
10. nathan@example.com / nathan@12
11. neha@example.com / neha5678
12. arjun@example.com / arjun@456
13. zara@example.com / zara1234
14. david@example.com / david@789
15. isha@example.com / isha2024
```

---

## 🧪 Testing Workflow (Step-by-Step)

### Test 1: Login Functionality
```
1. Open browser: http://localhost:5000/frontend/index.html
   (or open frontend/index.html directly if using local file)
2. Enter: alice@example.com
3. Password: pass123
4. Click "Login Now"
✅ Expected: Redirect to dashboard.html with welcome message
```

### Test 2: Registration Functionality
```
1. On login page, click "Create one" link
2. Enter: 
   - Full Name: Test Student
   - Email: test@example.com
   - Password: testpass123
3. Click "Create Account"
✅ Expected: New account created, redirect to dashboard.html
```

### Test 3: Password Reset Functionality
```
1. On login page, click "Forgot your password?" link
2. Enter registered email: alice@example.com
3. Enter new password: newpass123
4. Click "Reset"
✅ Expected: Alert "Password reset successfully", redirect to login
5. Login with new password: newpass123
✅ Expected: Login successful with new password
```

### Test 4: Subject Enrollment
```
1. Login successfully
2. Click "Subjects" in navigation
3. Find "Data Structures" (Computer Science)
4. Select instructor from dropdown
5. Click "Enroll Now"
✅ Expected: Success message, enrollment recorded
```

### Test 5: Dashboard View
```
1. After enrollment, click "Dashboard"
2. View enrollments
✅ Expected: Shows enrolled subjects with details
✅ Shows total credits, instructors count
```

### Test 6: Add Study Notes
```
1. Click "Notes" in navigation
2. Select enrolled subject from dropdown
3. Type a note in textarea
4. Click "Save Note"
✅ Expected: Note appears below in notes list
```

### Test 7: Submit Feedback
```
1. Click "Feedback" in navigation
2. Select instructor from dropdown
3. Write feedback in textarea
4. Click "Submit"
✅ Expected: Success alert, feedback recorded
```

### Test 8: Dark Mode Toggle
```
1. Click moon/sun icon (top-right corner)
2. Refresh page (F5)
✅ Expected: Dark mode persists on refresh
3. Toggle again
✅ Expected: Switches back to light mode
```

### Test 9: Button Navigation
```
1. Test all navigation links:
   - "Home" button → home.html
   - "Dashboard" → dashboard.html
   - "Subjects" → subjects.html
   - "Staff" → staff_profiles.html
   - "Notes" → notes.html
   - "Feedback" → feedback.html
✅ Expected: All pages load correctly
```

### Test 10: Logout Functionality
```
1. Click "Logout" link
✅ Expected: Redirected to login page, localStorage cleared
2. Try accessing dashboard.html directly
✅ Expected: Redirected to login page (protected route)
```

---

## 📊 Database Verification

### To check created data:
1. Open `database/portal.db` with SQLite Browser
2. Verify tables:
   - `student` (15 records)
   - `staff` (5 records)
   - `subject` (6 records)
   - `enrollment` (empty - populated by users)
   - `note` (empty - populated by users)
   - `feedback` (empty - populated by users)
   - `staff_subject` (association table)

### API Endpoint Testing (using curl or Postman):

```bash
# Test Login
curl -X POST http://127.0.0.1:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"pass123"}'

# Test Register
curl -X POST http://127.0.0.1:5000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"pass123"}'

# Test Password Reset
curl -X POST http://127.0.0.1:5000/reset-password \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"newpass123"}'

# Get All Subjects
curl http://127.0.0.1:5000/subjects

# Get Staff List
curl http://127.0.0.1:5000/staff

# Get Departments
curl http://127.0.0.1:5000/departments
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Login not working** | Ensure server is running: `python app.py` from backend folder |
| **"Connection error" alert** | Check if http://127.0.0.1:5000 is accessible |
| **Buttons not responding** | Clear browser cache (Ctrl+Shift+Del), try incognito mode |
| **Data not saving** | Check browser console (F12) for errors |
| **Dark mode not persisting** | Enable localStorage in browser settings |
| **Cannot access database** | Delete `database/portal.db` and restart server |

---

## 📈 Success Criteria

✅ All tests passed when:
- [x] Login with pre-seeded accounts works
- [x] New registration creates accounts in database
- [x] Password reset changes password in database
- [x] Subject enrollment saves to database
- [x] Dashboard shows enrolled subjects
- [x] Notes persist in database
- [x] Feedback saves to database
- [x] Dark mode preference persists
- [x] All buttons navigate correctly
- [x] Logout clears session
- [x] Protected pages redirect unauthorized access

---

## 🔄 Data Flow

```
User Input → Frontend (HTML/JS) 
  ↓
Form Submission
  ↓
HTTP Request → Backend (Flask)
  ↓
Data Validation
  ↓
Database Operation (SQLite)
  ↓
Response JSON → Frontend
  ↓
Update UI / Redirect
```

---

## 📝 Database Credentials

### Current Setup (SQLite)
- **Type**: SQLite (File-based)
- **Location**: `database/portal.db`
- **Username**: Not required
- **Password**: Not required
- **Connection String**: `sqlite:///database/portal.db`

### Optional Upgrade to MySQL
Edit `backend/app.py` line 14:
```python
# MySQL Example:
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+mysqlconnector://root:password@localhost/student_portal'
```

Replace:
- `root` with your MySQL username
- `password` with your MySQL password
- Install: `pip install mysql-connector-python`

---

## 🎯 Next Steps

1. ✅ Start backend server: `python app.py`
2. ✅ Open frontend in browser (http://localhost:5000/frontend/ or local file)
3. ✅ Test login with credentials above
4. ✅ Create enrollments and test features
5. ✅ Register new account to test data persistence
6. ✅ Try password reset workflow

**All functionality is working!** 🎉
