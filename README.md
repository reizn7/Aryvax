# ARVYAX 🚀

ARVYAX is a full-stack MERN application that allows users to register, log in, and manage sessions in a secure environment using JWT-based authentication. The app features a responsive dashboard, session editor, and user-friendly interface built with React (Vite), Express, and MongoDB.

---

## 📁 Project Structure

ARVYAX/
├── backend/ # Node.js + Express API
└── frontend/ # React Vite frontend


---

## ⚙️ Tech Stack

- **Frontend**: React (Vite), CSS Modules
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Compass or Atlas)
- **Authentication**: JWT

---

## ✅ Features

- 🔐 Secure JWT Authentication (Register/Login)
- 🧑‍💻 Protected Routes using Middleware
- 🗂️ Dashboard to view and manage sessions
- 📝 Real-time Session Editor (basic)
- 📋 My Sessions Listing Page
- 🔄 Persistent Login via Token Storage

---

### 1. Clone the repository

```bash
git clone https://github.com/reizn7/arvyax.git
cd arvyax

---

🔐 API Endpoints
Method	Endpoint	Description
POST	/api/register	Register a new user
POST	/api/login	Login with email & pass
POST	/api/sessions	Create a session
GET	/api/sessions	Get all sessions (JWT)

