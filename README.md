# DEMO LINK: https://drive.google.com/file/d/1Abn_-B0oCcAybd7qDgfoI7kIPr4Vsaw9/view?usp=drivesdk

# 🚖 UCAB – Online Cab Booking System

<div align="center">

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Bootstrap](https://img.shields.io/badge/UI-Bootstrap-purple?logo=bootstrap)
![License](https://img.shields.io/badge/License-MIT-blue)

**A Full Stack MERN Cab Booking Application with User, Driver, and Admin Modules**

</div>

---

# 📖 Overview

UCAB is a **MERN Stack Online Cab Booking System** developed to simplify cab booking and ride management.

The application provides three separate modules:

- 👤 User
- 🚖 Driver
- 🛠️ Admin

Each module has its own authentication and dashboard with role-based access control using **JWT Authentication**.

---

# ✨ Features

## 👤 User Module

- User Registration
- User Login
- JWT Authentication
- Book a Cab
- View Booking History
- User Dashboard
- Logout

---

## 🚖 Driver Module

- Driver Registration
- Driver Login
- View Pending Rides
- Accept Ride
- Complete Ride
- Driver Dashboard
- Logout

---

## 🛠️ Admin Module

- Secure Admin Login
- Dashboard Statistics
- View All Users
- View All Drivers
- View All Bookings
- Delete Users
- Delete Drivers
- Delete Bookings
- Logout

---

# 🛠 Technology Stack

## Frontend

- React.js
- React Router DOM
- Bootstrap 5
- Axios
- HTML5
- CSS3

---

## Backend

- Node.js
- Express.js

---

## Database

- MongoDB Atlas
- Mongoose

---

## Authentication

- JWT (JSON Web Token)
- bcryptjs

---

## Development Tools

- Visual Studio Code
- Postman
- Git
- GitHub
- MongoDB Compass

---

# 📂 Project Structure

```
UCAB
│
├── client
│   │
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── server
│   │
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── documentation
│
├── screenshots
│
└── README.md
```

---

# 🔐 Authentication

The application uses **JWT Authentication**.

### Roles

- User
- Driver
- Admin

Passwords are encrypted using **bcryptjs** before being stored in MongoDB.

---

# 🚀 Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/ucab.git
```

---

## 2️⃣ Backend Setup

```bash
cd server
```

Install dependencies

```bash
npm install
```

Run server

```bash
npm start
```

---

## 3️⃣ Frontend Setup

```bash
cd client
```

Install dependencies

```bash
npm install
```

Run React

```bash
npm start
```

---

# ⚙ Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secret_key
```

---

# 🗄 Database Collections

MongoDB contains the following collections:

```
Users

Drivers

Bookings

Admins
```

---

# 📷 Screenshots

Add screenshots of the following pages.

- 🏠 Home Page
- 👤 User Login
- 👤 User Dashboard
- 🚖 Book Ride
- 📋 Booking History
- 🚖 Driver Login
- 🚖 Driver Dashboard
- 🛠 Admin Login
- 🛠 Admin Dashboard

Example

```
screenshots/
│
├── home.png
├── login.png
├── register.png
├── dashboard.png
├── booking.png
├── driver-dashboard.png
└── admin-dashboard.png
```

---

# 📊 System Workflow

```
User
   │
   ▼

Register/Login

   │
   ▼

Book Ride

   │
   ▼

Booking Stored in MongoDB

   │
   ▼

Driver Dashboard

   │
   ▼

Driver Accepts Ride

   │
   ▼

Ride Completed

   │
   ▼

Booking Updated

   │
   ▼

Admin Dashboard

View Users
View Drivers
View Bookings
Delete Records
```

---

# 📌 API Modules

### User APIs

- Register
- Login
- Book Ride
- My Bookings

---

### Driver APIs

- Register
- Login
- Pending Rides
- Accept Ride
- Complete Ride

---

### Admin APIs

- Login
- Dashboard
- View Users
- View Drivers
- View Bookings
- Delete Users
- Delete Drivers
- Delete Bookings

---

# 🔒 Security Features

- JWT Authentication
- Password Hashing
- Protected Routes
- Role-Based Access
- Secure REST APIs

---

# 🎯 Future Enhancements

- 📍 Live GPS Tracking
- 💳 Online Payment Gateway
- ⭐ Driver Rating System
- 📧 Email Notifications
- 📱 SMS Notifications
- 📍 Google Maps Integration
- 🚨 SOS Emergency Button
- 💬 In-App Chat
- 📈 Ride Analytics
- 📊 Admin Reports
- 🌙 Dark Mode

---

# 🧪 Testing

The application has been tested for:

- User Registration
- User Login
- Driver Login
- Admin Login
- Booking Ride
- Ride Acceptance
- Ride Completion
- Dashboard Loading
- Delete Operations
- Authentication

---

# 👨‍💻 Developer

**Madduri Vinay Siva Sai Charan**

Bachelor of Technology (B.Tech)

Department of Computer Science and Engineering

Final Year Major Project

---

# 📄 License

This project is developed for **educational and academic purposes**.

---

# 🙏 Acknowledgements

- React.js
- Node.js
- Express.js
- MongoDB Atlas
- Bootstrap
- JWT
- Axios
- Mongoose
- Open Source Community

---

<div align="center">

### ⭐ If you like this project, consider giving it a Star on GitHub ⭐

**Thank You!**

</div>
