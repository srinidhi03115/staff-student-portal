from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Student, Staff, Subject, Feedback, Enrollment, Note
import os

print("🔄 Initializing Flask app...")

app = Flask(__name__)

# Enable CORS
CORS(app)

print("✅ Flask app created")

# ==================================================
# DATABASE CONFIGURATION
# ==================================================

# Check for DATABASE_URL first (production/Render uses this)
DATABASE_URL = os.getenv("DATABASE_URL")

print(f"📍 DATABASE_URL env var: {DATABASE_URL}")

if DATABASE_URL:
    # use whatever DATABASE_URL is provided (sqlite, postgresql, mysql, etc.)
    print(f"✅ Using DATABASE_URL: {DATABASE_URL}")
    app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
else:
    # fall back to MySQL config for local development
    print("⚠️  DATABASE_URL not set, falling back to MySQL config...")
    try:
        from config import (
            MYSQL_USERNAME as CFG_MYSQL_USERNAME,
            MYSQL_PASSWORD as CFG_MYSQL_PASSWORD,
            MYSQL_HOST as CFG_MYSQL_HOST,
            MYSQL_PORT as CFG_MYSQL_PORT,
            MYSQL_DATABASE as CFG_MYSQL_DATABASE,
        )
    except ImportError:
        CFG_MYSQL_USERNAME = CFG_MYSQL_PASSWORD = CFG_MYSQL_HOST = None
        CFG_MYSQL_PORT = 3306
        CFG_MYSQL_DATABASE = None

    MYSQL_USERNAME = os.getenv("MYSQL_USERNAME", CFG_MYSQL_USERNAME or "root")
    MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", CFG_MYSQL_PASSWORD or "")
    MYSQL_HOST = os.getenv("MYSQL_HOST", CFG_MYSQL_HOST or "localhost")
    MYSQL_PORT = int(os.getenv("MYSQL_PORT", CFG_MYSQL_PORT or 3306))
    MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", CFG_MYSQL_DATABASE or "").strip()

    # validate required fields for MySQL
    missing = []
    for name, val in (
        ("MYSQL_USERNAME", MYSQL_USERNAME),
        ("MYSQL_PASSWORD", MYSQL_PASSWORD),
        ("MYSQL_HOST", MYSQL_HOST),
        ("MYSQL_DATABASE", MYSQL_DATABASE),
    ):
        if not val:
            missing.append(name)

    if missing:
        if "MYSQL_DATABASE" in missing:
            raise RuntimeError("MYSQL_DATABASE must be set via environment or config.py")
        app.logger.warning(
            "Using default values for: %s (consider setting environment variables).",
            ", ".join(missing),
        )

    app.config['SQLALCHEMY_DATABASE_URI'] = (
        f"mysql+pymysql://{MYSQL_USERNAME}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}"
    )

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# ==================================================
# CREATE TABLES
# ==================================================

with app.app_context():
    try:
        db.create_all()
        print("✅ Database tables created successfully")
    except Exception as e:
        print(f"⚠️  Warning: Could not create database tables: {e}")
        print("(This may be normal if the database is read-only or already exists)")

# ==================================================
# ROOT ROUTE (IMPORTANT FOR RENDER HEALTH CHECK)
# ==================================================

@app.route("/")
def home():
    return jsonify({"status": "Server running successfully"})


# ==================================================
# SUBJECT ROUTES
# ==================================================

@app.route('/subjects', methods=['GET'])
def get_subjects():
    dept = request.args.get('department')

    if dept:
        subjects = Subject.query.filter_by(department=dept).all()
    else:
        subjects = Subject.query.all()

    return jsonify([s.serialize() for s in subjects])


@app.route('/staff', methods=['GET'])
def get_staff():
    staffs = Staff.query.all()
    return jsonify([s.serialize() for s in staffs])


@app.route('/departments', methods=['GET'])
def get_departments():
    depts = db.session.query(Subject.department).distinct().all()
    return jsonify([d[0] for d in depts])


# ==================================================
# AUTHENTICATION
# ==================================================

@app.route('/register', methods=['POST'])
def register():
    data = request.json

    if Student.query.filter_by(email=data.get('email')).first():
        return jsonify({"error": "Email already exists"}), 409

    new_student = Student(
        name=data.get('name'),
        email=data.get('email'),
        password=data.get('password')
    )

    db.session.add(new_student)
    db.session.commit()

    return jsonify({
        "message": "Registration successful",
        "student_id": new_student.id
    }), 201


@app.route('/login', methods=['POST'])
def login():
    data = request.json

    student = Student.query.filter_by(email=data.get('email')).first()

    if student and student.password == data.get('password'):
        return jsonify({
            "message": "Login successful",
            "student_id": student.id
        }), 200

    return jsonify({"error": "Invalid email or password"}), 401


# ==================================================
# FEEDBACK
# ==================================================

@app.route('/feedback', methods=['POST'])
def submit_feedback():
    data = request.json

    feedback = Feedback(
        student_id=data['student_id'],
        staff_id=data['staff_id'],
        comment=data['comment']
    )

    db.session.add(feedback)
    db.session.commit()

    return jsonify({"message": "Feedback submitted successfully"})


# ==================================================
# ENROLLMENT
# ==================================================

@app.route('/enroll', methods=['POST'])
def enroll():
    data = request.json

    enrollment = Enrollment(
        student_id=data['student_id'],
        subject_id=data['subject_id'],
        staff_id=data['staff_id']
    )

    db.session.add(enrollment)
    db.session.commit()

    return jsonify({"message": "Enrollment successful"})


# ==================================================
# LOCAL RUN (Only for local testing)
# ==================================================

print("✅ App fully initialized and ready")

if __name__ == '__main__':
    print("🚀 Running locally on http://127.0.0.1:5000")
    app.run(debug=True)