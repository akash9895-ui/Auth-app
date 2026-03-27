# 🔐 Full Stack Authentication System

A complete authentication system built with React, Node.js, Express, and PostgreSQL featuring JWT-based authentication, bcrypt password hashing, and protected routes.

---

## 🌟 Features

- ✅ User Registration with validation
- ✅ User Login with JWT authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes (frontend + backend)
- ✅ Persistent login sessions via localStorage
- ✅ Auto logout on token expiry
- ✅ User Dashboard with profile data
- ✅ Recent activity tracking
- ✅ Responsive UI design

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React | UI framework |
| React Router | Page navigation |
| Axios | API calls |
| Context API | Global state management |
| localStorage | Persistent login sessions |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express | Web framework |
| PostgreSQL | Database |
| JWT | Authentication tokens |
| bcrypt | Password hashing |
| dotenv | Environment variables |
| CORS | Cross origin requests |

---

## 📁 Project Structure
```
auth-app/
├── backend/
│   ├── config/
│   │   └── db.js              # PostgreSQL connection
│   ├── middleware/
│   │   └── auth.js            # JWT verification middleware
│   ├── routes/
│   │   ├── auth.js            # Register and login routes
│   │   └── user.js            # Protected user routes
│   ├── .env                   # Environment variables
│   ├── server.js              # Express app entry point
│   └── package.json
│
└── frontend/
    └── src/
        ├── context/
        │   └── AuthContext.js      # Global auth state
        ├── components/
        │   └── ProtectedRoute.js   # Route protection
        ├── pages/
        │   ├── Register.js         # Sign up page
        │   ├── Login.js            # Sign in page
        │   └── Dashboard.js        # Protected dashboard
        ├── App.js                  # Routes setup
        └── index.js
```

---

## ⚙️ Installation & Setup

### Prerequisites
Make sure you have these installed:
- Node.js (v18+)
- PostgreSQL (v14+)
- npm (v9+)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/auth-app.git
cd auth-app
```

### 2. Setup the Database
Open PostgreSQL and run:
```sql
CREATE DATABASE authdb;

\c authdb

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:
```
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/authdb
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Start the backend:
```bash
nodemon server.js
```

### 4. Setup Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm start
```

---

## 🌐 API Endpoints

### Auth Routes (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create new account |
| POST | /api/auth/login | Login and get token |

### User Routes (Protected 🔒)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/user/profile | Get user profile |
| GET | /api/user/dashboard | Get dashboard data |
| GET | /api/user/validate | Validate JWT token |

### Request Example
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "mypassword123"
}
```

### Response Example
```json
{
  "success": true,
  "message": "Welcome back, John!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John",
    "email": "john@example.com"
  }
}
```

---

## 🔒 Security Features

### Password Hashing
Passwords are never stored as plain text. bcrypt converts them into an irreversible hash:
```
"mypassword123" → "$2a$12$K8Lk9mXvP2qR5tN3wY7uO..."
```

### JWT Authentication
After login the server creates a signed token containing the user's info. Every protected request must include this token:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Protected Routes
Both frontend and backend protect private pages:
- **Frontend** → ProtectedRoute redirects logged out users to login
- **Backend** → auth middleware verifies token before returning data

---

## 🔄 How Authentication Works
```
1. User registers → password gets hashed → saved to PostgreSQL
2. User logs in → password verified → JWT token created
3. Token saved to localStorage → sent with every request
4. Backend verifies token → returns protected data
5. User logs out → token deleted from localStorage
```

---

## 🚀 Future Improvements

- [ ] Forgot password with email reset
- [ ] Google OAuth login
- [ ] Profile picture upload
- [ ] Two factor authentication
- [ ] Rate limiting
- [ ] Deploy to Railway + Vercel

---

## 👨‍💻 Author

**Akash**
- GitHub: [@yourusername](https://github.com/yourusername)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
