# Subscription Management Dashboard (MERN)

A simple subscription-based course dashboard where users can register, log in, purchase courses, and view their purchased courses in a personal dashboard.

---

## 🚀 Setup & Run Instructions

### Prerequisites

* Node.js (v18+ recommended)
* MongoDB (local or Atlas)
* npm or yarn

---

### 1️⃣ Backend Setup (Server)

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:

```env
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

Server will run at:

```
http://localhost:3001
```

---

### 2️⃣ Frontend Setup (Client)

```bash
cd client
npm install
npm run dev
```

React app will run at:

```
http://localhost:3000
```

---

### 3️⃣ Application Flow

* Register a new user
* Login with registered credentials
* Browse courses on Home page
* Buy a course (stored per user)
* Purchased courses appear in Dashboard
* Buy button disables once course is purchased

---

## 🛠 Tech Stack Used

### Frontend

* React.js
* React Router DOM
* Axios
* Bootstrap

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

### Tools

* Nodemon
* VS Code
* Postman (API testing)

---

## 👨‍💻 Author

**Name:** Harishna K
**Role:** Frontend / MERN Stack Developer
**Email:** [harishna.gkc@gmail.com](mailto:gowri@gmail.com)
**Location:** India

---

## 📌 Notes

* This project is built as a reusable SaaS dashboard template
* Authentication is implemented using JWT
* Each user's purchases are isolated and secure

---

✨ Happy Coding!
