CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT
);

CREATE TABLE staff (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    education TEXT,
    experience TEXT
);

CREATE TABLE subject (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    department TEXT,
    credits INTEGER
);

-- association table for subjects each staff can teach
CREATE TABLE staff_subject (
    staff_id INTEGER,
    subject_id INTEGER,
    FOREIGN KEY(staff_id) REFERENCES staff(id),
    FOREIGN KEY(subject_id) REFERENCES subject(id)
);

CREATE TABLE feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    staff_id INTEGER,
    comment TEXT,
    FOREIGN KEY(student_id) REFERENCES students(id),
    FOREIGN KEY(staff_id) REFERENCES staff(id)
);

CREATE TABLE enrollment (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    subject_id INTEGER,
    staff_id INTEGER,
    FOREIGN KEY(student_id) REFERENCES students(id),
    FOREIGN KEY(subject_id) REFERENCES subject(id),
    FOREIGN KEY(staff_id) REFERENCES staff(id)
);

CREATE TABLE note (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject_id INTEGER,
    content TEXT,
    FOREIGN KEY(subject_id) REFERENCES subject(id)
);

