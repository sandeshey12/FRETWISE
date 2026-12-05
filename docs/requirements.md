
# Fretwise — Project Requirements

## 1. Project Overview

Fretwise is an interactive guitar-learning web application that combines structured lessons, instrument tuning, audio recording and machine-learning-based technique feedback.

## 2. User Roles

### 2.1 Learner
- Register and log in.
- View level-based lessons and exercises.
- Record guitar exercises.
- Receive technique-level feedback.
- Track XP, streaks and learning progress.

### 2.2 Teacher
- Upload lesson videos.
- Manage published lessons.
- View video views, likes and comments.

### 2.3 Admin
- Manage user accounts.
- Manage learning content.
- Moderate platform content.

## 3. Functional Requirements

- User registration and login with role-based access.
- Level-based lessons and exercises.
- Browser-based tuner for guitar, ukulele and bass.
- Audio recording for exercises.
- Classification of nine guitar-playing techniques.
- Feedback using machine-learning predictions and rule-based checks.
- Progress, XP and streak tracking.
- Teacher video uploads and engagement statistics.
- Admin user and content management.

## 4. Non-Functional Requirements

- Beginner-friendly interface.
- Responsive web design.
- Feedback should be returned within a few seconds.
- Passwords must be securely hashed.
- Learner data must be protected.
- Invalid or poor-quality audio should not crash the application.
- Frontend, backend and machine-learning components should be separated.

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | MySQL |
| Audio Processing | librosa |
| Machine Learning | scikit-learn (SVM) |
| Version Control | Git and GitHub |
| UI/UX Design | Figma |

## 6. Project Scope

### Included
- Structured guitar-learning lessons.
- Guitar, ukulele and bass tuner.
- Technique classification.
- Practice feedback.
- Learner progress tracking.
- Teacher and admin functionality.

### Excluded
- Professional-grade audio processing.
- Replacing a human guitar teacher.
- Diagnosing every possible playing error.
- A separate mobile application.
- Commercial payment infrastructure.
