# School Management System

A full-stack web application designed for schools to manage students, teachers, attendance, and marks. The system includes a React frontend and a Django REST Framework backend using PostgreSQL as its primary database.

## 🛠️ Technology Stack
- **Frontend**: React.js, React Router, Axios, Bootstrap (via CSS classes)
- **Backend**: Python, Django, Django REST Framework, Simple JWT
- **Database**: PostgreSQL
- **Security**: Environment Variables (`.env`), JWT Token-based Authentication, OTP Verification via Gmail SMTP

---

## 📂 Project Structure

```
SchoolManagementSystem/
│
├── backend/                  # Django REST API Backend
│   ├── accounts/             # User Auth, Registration, Login, OTP Verification
│   ├── attendance/           # Student Attendance Tracking
│   ├── config/               # Main Django Settings & URLs
│   ├── marks/                # Student Marks & Grading
│   ├── students/             # Student Profiles
│   ├── teachers/             # Teacher Profiles
│   ├── .env                  # Environment Variables (Database, Email Secrets)
│   ├── manage.py             # Django entry point
│   └── requirements.txt      # Python dependencies
│
└── frontend/                 # React Frontend
    ├── src/
    │   ├── components/       # Navbar, Sidebar, etc.
    │   ├── pages/            # Dashboard, Login, Register, Students, etc.
    │   ├── services/         # Axios API setup
    │   ├── App.jsx           # Main React Router setup
    │   └── main.jsx          # React entry point
    ├── package.json          # Node dependencies
    └── vite.config.js        # Vite Build Configuration
```

---

## 🚀 Setup & Installation

### 1. Database Setup (PostgreSQL)
Ensure you have PostgreSQL installed. Open your `psql` terminal and run:
```sql
CREATE DATABASE school_db OWNER sagar;
-- Or if the database exists:
ALTER DATABASE school_db OWNER TO sagar;
```

### 2. Backend Setup
1. Open the `backend/` directory in your terminal.
2. Create and activate a virtual environment:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\activate
   ```
3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
4. Create a `.env` file inside the `backend/` folder (reference the credentials you configured previously).
5. Apply database migrations:
   ```powershell
   python manage.py makemigrations
   python manage.py migrate
   ```
6. Create an admin superuser:
   ```powershell
   python manage.py createsuperuser
   ```
7. Start the backend server:
   ```powershell
   python manage.py runserver
   ```

### 3. Frontend Setup
1. Open the `frontend/` directory in your terminal.
2. Install Node modules:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

---

## 🔐 Features & Architecture
- **Role-Based Access Control (RBAC):** Users are classified into `admin`, `teacher`, and `student` roles. The frontend restricts route access based on these roles.
- **Secure Authentication:** After entering login credentials, an OTP is generated and emailed to the user via Gmail SMTP. A valid OTP returns a JWT pair (access + refresh) which is stored locally.
- **Django Admin Panel:** Fully integrated models allowing superusers to view, add, and modify Users, Students, Teachers, Marks, and Attendance directly from `localhost:8000/admin`.
- **API Interceptors:** The frontend automatically attaches the user's `Bearer` token to all outgoing API requests using an Axios interceptor (`services/api.js`).

---

## 👨‍💻 Developed By
Sagar Thapa
