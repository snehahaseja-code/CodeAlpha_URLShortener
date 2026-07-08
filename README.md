# 🔗 CodeAlpha URL Shortener

<div align="center">

# 🔗 CodeAlpha URL Shortener

### A Secure & Feature-Rich URL Shortener REST API

[![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Backend-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite)](https://www.sqlite.org/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens)](https://jwt.io/)
[![REST API](https://img.shields.io/badge/API-REST-0096D6?style=for-the-badge)](#)
[![GitHub](https://img.shields.io/badge/GitHub-snehahaseja--code-181717?style=for-the-badge&logo=github)](https://github.com/snehahaseja-code)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sneha%20Haseja-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/sneha-haseja)

Developed as part of the **CodeAlpha Backend Development Internship**.

</div>

---

# 📖 Overview

CodeAlpha URL Shortener is a RESTful backend application built with **Node.js**, **Express.js**, and **SQLite** that converts long URLs into short, easy-to-share links.

The project includes user authentication, custom aliases, expiration dates, analytics, and secure API endpoints protected using JWT authentication.

---

# ✨ Features

- 🔐 User Registration & Login
- 🔑 JWT Authentication
- 🔗 Generate Short URLs
- ✏️ Custom URL Alias
- ⏰ URL Expiration
- 📊 Click Analytics
- 👤 User-specific URL Management
- 🚀 Automatic URL Redirection
- 📁 RESTful API Architecture
- 🛡️ Secure Password Hashing
- ⚡ Centralized Error Handling
- 🗄️ SQLite Database Integration

---

# 🛠️ Tech Stack

## Backend

- Node.js
- Express.js

## Database

- SQLite
- Sequelize ORM

## Authentication

- JSON Web Token (JWT)
- bcryptjs

## Other Packages

- NanoID
- dotenv
- cors
- helmet
- express-validator
- nodemon

---

# 📂 Project Structure

```
CodeAlpha_URLShortener
│
├── backend
│   ├── config
│   ├── controllers
│   ├── database
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/snehahaseja-code/CodeAlpha_URLShortener.git
```

Move to project directory

```bash
cd CodeAlpha_URLShortener/backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
BASE_URL=http://localhost:5000
JWT_SECRET=your_secret_key
```

Run the project

```bash
npm run dev
```

or

```bash
npm start
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

---

## URL Management

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/urls` | Create Short URL |
| GET | `/api/urls` | Get User URLs |
| GET | `/api/urls/:id` | Get URL Details |
| DELETE | `/api/urls/:id` | Delete URL |

---

## Analytics

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/urls/:id/analytics` | URL Analytics |

---

## Redirect

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/:shortCode` | Redirect to Original URL |

---

# 📊 Database

The application uses **SQLite** with **Sequelize ORM**.

### Tables

- Users
- URLs

Stored Information:

- Original URL
- Short Code
- Custom Alias
- Expiration Date
- Click Count
- User Information

---

# 🧪 API Testing

The REST APIs were tested using **Postman**.

The project includes endpoints for:

- Authentication
- URL Shortening
- URL Analytics
- Redirect
- User Management

---

# 🚀 Future Improvements

- QR Code Generation
- Admin Dashboard
- Password Reset
- URL Categories
- URL Expiration Notifications
- Advanced Analytics Dashboard
- Rate Limiting per User
- Export Analytics Reports

---

# 👩‍💻 Developer

**Sneha Haseja**

🎓 BS Computer Science Student

### GitHub

https://github.com/snehahaseja-code

### LinkedIn

https://www.linkedin.com/in/sneha-haseja

---

# 📜 Internship

**Organization:** CodeAlpha

**Domain:** Backend Development

**Project:** URL Shortener REST API

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

---

<div align="center">

Made with ❤️ by **Sneha Haseja**

</div>