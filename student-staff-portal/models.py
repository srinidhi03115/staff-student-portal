from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

# many-to-many association between staff and subjects
staff_subject = db.Table('staff_subject',
    db.Column('staff_id', db.Integer, db.ForeignKey('staff.id')),
    db.Column('subject_id', db.Integer, db.ForeignKey('subject.id'))
)

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    email = db.Column(db.String(100), unique=True)
    password = db.Column(db.String(100))
    enrollments = db.relationship('Enrollment', backref='student', lazy=True)

class Staff(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    education = db.Column(db.String(200))
    experience = db.Column(db.String(200))
    subjects = db.relationship('Subject', secondary=staff_subject, backref='staffs')

    def serialize(self):
        # include subjects taught
        return {
            "id": self.id,
            "name": self.name,
            "education": self.education,
            "experience": self.experience,
            "subjects": [s.id for s in self.subjects]
        }

class Subject(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100))
    department = db.Column(db.String(100))
    credits = db.Column(db.Integer)
    notes = db.relationship('Note', backref='subject', lazy=True)

    def serialize(self):
        return {
            "id": self.id,
            "name": self.name,
            "department": self.department,
            "credits": self.credits,
            "staffs": [s.id for s in self.staffs]
        }

class Feedback(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer)
    staff_id = db.Column(db.Integer)
    comment = db.Column(db.String(300))

class Enrollment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey('student.id'))
    subject_id = db.Column(db.Integer, db.ForeignKey('subject.id'))
    staff_id = db.Column(db.Integer, db.ForeignKey('staff.id'))

    def serialize(self):
        return {
            "id": self.id,
            "student_id": self.student_id,
            "subject_id": self.subject_id,
            "staff_id": self.staff_id
        }

class Note(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    subject_id = db.Column(db.Integer, db.ForeignKey('subject.id'))
    content = db.Column(db.Text)

    def serialize(self):
        return {
            "id": self.id,
            "subject_id": self.subject_id,
            "content": self.content
        }

