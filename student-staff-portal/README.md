# 📚 Student-Staff Portal - Documentation Index

## 🎯 START HERE

Welcome! Your portal is **fully operational**. Choose your guide:

### ⚡ Quick Start (2 minutes)
👉 **[QUICK_START.md](QUICK_START.md)** - Launch server and login immediately

### 🔧 Complete Setup (30 minutes)
👉 **[SETUP_AND_USAGE.md](SETUP_AND_USAGE.md)** - Full detailed guide with all features

### 🧪 Testing & Verification
👉 **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Step-by-step testing procedures

### 🗄️ Database Configuration
👉 **[DATABASE_CONFIG.md](DATABASE_CONFIG.md)** - SQLite details & MySQL upgrade options

### 🔐 Credentials & Passwords
👉 **[CREDENTIALS_REFERENCE.md](CREDENTIALS_REFERENCE.md)** - All 15 student accounts & configuration

### ✅ What Was Fixed
👉 **[FIXES_SUMMARY.md](FIXES_SUMMARY.md)** - All 7 bugs fixed and current status

---

## 📊 Portal Status
- Grouped by department
- Each subject shows: Name, Credits, Available Staff dropdown
- Enroll button (only visible if logged in)
- Department credit subtotal
- Auto-redirect to login if not authenticated

**Step 5: View Staff Profiles (staff_profiles.html)**
- Staff card layout: Name, Education, Experience
- Search box filters staff in real-time
- Shows which subjects each staff teaches
- No login required (publicly accessible)

**Step 6: Access Resources**
- **Notes (notes.html)**: Select subject → Load/Add notes
- **Feedback (feedback.html)**: Select staff → Submit feedback comments
- Both require login (auto-redirects if not authenticated)

---

## 2. Backend Features

### Database Models
```
Student
  - id, name, email, password
  - Relationships: enrollments

Staff
  - id, name, education, experience
  - many-to-many: subjects

Subject
  - id, name, department, credits
  - Relationships: notes, enrollments

Enrollment
  - id, student_id, subject_id, staff_id
  - Links students to subject+staff pairs

Note
  - id, subject_id, content
  - Study materials for subjects

Feedback
  - id, student_id, staff_id, comment
  - Student reviews/comments on staff
```

### REST API Endpoints

| Route | Method | Purpose |
|-------|--------|---------|
| `/register` | POST | Create new student account |
| `/login` | POST | Authenticate student |
| `/reset-password` | POST | Update password by email |
| `/profile` | GET | Fetch student profile |
| `/staff` | GET | List all staff (with search query param) |
| `/departments` | GET | List unique departments |
| `/subjects` | GET | List subjects (optionally filtered by department) |
| `/enroll` | POST | Enroll student in subject+staff combo |
| `/enrollments` | GET | Get student's enrollments |
| `/notes` | GET/POST | Fetch or add notes for subject |
| `/feedback` | POST | Submit feedback for staff |

### Dummy Data (Auto-seeded)
- **Students**: Alice, Bob
- **Staff**: Dr. Smith, Prof. Lee, Ms. Patel, Dr. Kumar, Prof. Rao
- **Subjects**: 
  - Computer Science: Data Structures, Algorithms
  - Electrical: Circuits
  - Business: Management
  - Mechanical: Thermodynamics
  - Civil: Structural Analysis
- **Relationships**: Each staff linked to specific subjects

---

## 3. Frontend Features

### Page Structure
All pages include:
- Header with logo + navigation menu
- "Home" link (index.html)
- "Register" link
- "Login" link
- "Dashboard" link
- "Staff Profiles" link
- "Subjects" link
- "Notes" link
- "Feedback" link
- Dark Mode Toggle (🌙/☀️)
- Logout link (visible only when logged in)
- Footer with copyright

### Smart Navigation
- Pages requiring login auto-redirect to login.html
- Logout clears student_id and returns to home
- Dark mode preference persisted in localStorage
- Smooth form submissions with feedback alerts

### Styling
- Responsive design (mobile/tablet/desktop)
- Gradient backgrounds
- Card-based layout for content
- Table styling for data display
- Smooth transitions and hover effects
- Dark mode CSS variant (inverted colors, adjusted contrast)
- Button styling with primary/secondary variants

### JavaScript Logic
- Form validation & submission handling
- API communication with error handling
- Client-side search/filtering (staff profiles)
- Dynamic content rendering (enrollments, notes, feedback)
- Local storage management (auth, dark mode)
- Page guards (auth checks)

---

## 4. Setup Instructions

### Requirements
- Python 3.7+
- Flask, Flask-SQLAlchemy, Flask-CORS
- Modern web browser

### Backend Setup
```bash
pip install flask flask_sqlalchemy flask_cors
cd backend
python app.py
```
- Backend starts on `http://127.0.0.1:5000`
- SQLite database auto-created at database/portal.db
- Dummy data seeded on first run

### Frontend Setup
```bash
cd frontend
# Option 1: Direct file open
# Open index.html in browser

# Option 2: Local server
python -m http.server 8000
# Visit http://localhost:8000/index.html
```

### Test Credentials
- Email: `alice@example.com` / Password: `pass123`
- Email: `bob@example.com` / Password: `bobsecure`

---

## 5. Key Features Summary

✅ **User Authentication**
- Secure registration
- Login with email/password
- Password reset functionality
- Session management via localStorage

✅ **Student Dashboard**
- View enrolled subjects
- Track total credits
- See assigned staff members

✅ **Subject Management**
- Browse by department
- View credit values
- Select available staff
- Enroll in subject+staff combo

✅ **Staff Directory**
- Search staff by name
- View education & experience
- See teaching assignments

✅ **Academic Support**
- Upload/view notes per subject
- Submit feedback to staff
- Easy resource access

✅ **User Experience**
- Dark mode toggle
- Responsive mobile design
- Persistent preferences
- Clear navigation
- Logout functionality
- Professional UI/UX

✅ **Security**
- Email uniqueness validation
- Password hashing ready
- CORS enabled for API
- Client-side auth checks

---

## 6. Project Structure
```
student-staff-portal/
  backend/
    app.py          (Flask server + endpoints)
    models.py       (SQLAlchemy models)
  database/
    schema.sql      (Database schema)
    portal.db       (SQLite database - auto-created)
  frontend/
    index.html      (Landing/Home)
    register.html   (Registration)
    login.html      (Login)
    forget.html     (Password Reset)
    dashboard.html  (Student Dashboard)
    subjects.html   (Subject Selection)
    staff_profiles.html (Staff Directory)
    notes.html      (Notes Access)
    feedback.html   (Feedback Form)
    app.js          (All frontend logic)
    style.css       (Responsive styling)
```

---

## 7. Selling Points for College Management

✅ **Complete Solution** – Covers all academic selection workflow
✅ **User-Friendly** – Intuitive navigation, clear instructions
✅ **Professional Design** – Modern UI with dark mode option
✅ **Fully Functional** – No broken links, all features work
✅ **Mobile Responsive** – Works on phones, tablets, desktops
✅ **Scalable Architecture** – API design allows easy extensions
✅ **Quick Implementation** – Ready to deploy with sample data
✅ **Secure** – Authentication & password reset built-in
✅ **Maintainable** – Clean code, well-documented
✅ **Impressive Demo** – 5-slide carousel, smooth interactions

---

## 8. Future Enhancements

- Student profile editing
- File upload for notes (PDFs)
- Staff dashboard
- Real-time notifications
- Email integration
- Payment gateway for fees
- Academic transcripts
- Advanced search/filters
- Analytics dashboard
- Multi-language support

---

**Version**: 1.0  
**Last Updated**: March 2, 2026  
**Status**: Production Ready ✅
