# 🚀 Scalable API Project

A Full Stack Application built using **Node.js, Express.js, MongoDB, React, and JWT Authentication**.

## 📌 Features

### Backend

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcryptjs
* Role Based Access Control (User/Admin)
* Protected Routes
* Task CRUD APIs
* MongoDB Integration
* REST API Versioning

### Frontend

* React + Vite
* User Registration Page
* User Login Page
* Dashboard
* Create Tasks
* View Tasks
* Delete Tasks
* Logout Functionality

---

## 🛠 Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* CORS

### Frontend

* React
* Vite
* Axios
* React Router DOM

---

## 📂 Project Structure

```text
scalable-api-project
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   └── routes
│   └── package.json
│
├── frontend
│   ├── src
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Manan120604/scalable-api-project.git
cd scalable-api-project
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Create `.env`

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/scalable_api
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Backend URL:

```text
http://localhost:5000
```

---

## 🔐 Authentication APIs

### Register

```http
POST /api/v1/auth/register
```

### Login

```http
POST /api/v1/auth/login
```

### Get Current User

```http
GET /api/v1/auth/me
```

---

## 📝 Task APIs

### Create Task

```http
POST /api/v1/tasks
```

### Get All Tasks

```http
GET /api/v1/tasks
```

### Get Task By ID

```http
GET /api/v1/tasks/:id
```

### Update Task

```http
PUT /api/v1/tasks/:id
```

### Delete Task

```http
DELETE /api/v1/tasks/:id
```

---

## 👨‍💼 Admin APIs

### Get All Users

```http
GET /api/v1/admin/users
```

Requires Admin Role.

---

## 📈 Scalability Features

* Modular Project Structure
* JWT Authentication
* Role-Based Authorization
* MongoDB Database Design
* API Versioning
* Middleware Architecture
* Frontend & Backend Separation

Future Improvements:

* Swagger Documentation
* Redis Caching
* Docker Deployment
* CI/CD Pipeline
* Load Balancing
* Microservices

---

## 👨‍💻 Author

**Manan Choudhary**

GitHub: https://github.com/Manan120604
