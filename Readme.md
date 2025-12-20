# 🎓 Internship Learning Management System (LMS)

A full-stack **Learning Management System (LMS)** built using the **MERN stack** with strict **Role-Based Access Control (RBAC)**.  
The platform simulates a real-world internship or training system where **Students**, **Mentors**, and **Admins** interact under clearly defined permissions.

---

## 🚀 Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- RBAC (Role-Based Access Control)

### Frontend
- React (Vite)
- Tailwind CSS
- Axios

---

## 👥 User Roles & Permissions

### 👨‍🎓 Student
- Register & login
- View **only assigned courses**
- Access chapters **sequentially**
- Complete chapters one by one
- Track progress
- Download certificate after **100% completion**

### 👨‍🏫 Mentor
- Login after admin approval
- Create courses
- Add chapters sequentially
- Assign courses to students
- View student progress

### 🛡️ Admin
- Login (created manually / seeded)
- Create mentor accounts
- Approve mentors (optional)
- Manage all users
- View platform analytics

---

## 🔐 Authentication & Authorization

- JWT-based authentication
- Token contains:
  ```json
  {
    "userId": "...",
    "role": "student | mentor | admin"
  }
