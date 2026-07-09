# 🔗 CodeAlpha URL Shortener

<div align="center">

# 🔗 CodeAlpha URL Shortener

### A Modern URL Shortener Web Application

[![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Backend-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite)](https://www.sqlite.org/)
[![REST API](https://img.shields.io/badge/API-REST-0096D6?style=for-the-badge)](#)
[![GitHub](https://img.shields.io/badge/GitHub-snehahaseja--code-181717?style=for-the-badge&logo=github)](https://github.com/snehahaseja-code)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sneha%20Haseja-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/sneha-haseja)

Developed as part of the **CodeAlpha Backend Development Internship**.

</div>

---

# 📖 Overview

CodeAlpha URL Shortener is a full-stack web application that converts long URLs into short, shareable links.

The application features a modern React frontend and a lightweight Express.js backend with SQLite for data storage. Users can shorten URLs, create custom aliases, view previously generated links, delete unwanted URLs, and track click counts.

---

# ✨ Features

- 🔗 Shorten long URLs
- ✏️ Create custom URL aliases
- 📋 View URL history
- 🗑️ Delete shortened URLs
- 📊 Track click counts
- 🚀 Automatic redirection to original URLs
- 💾 SQLite database storage
- ⚡ Fast and lightweight REST API
- 📱 Responsive user interface

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js

## Database

- SQLite (better-sqlite3)

## Additional Packages

### Frontend

- React Router DOM
- Axios

### Backend

- NanoID
- dotenv
- cors
- nodemon

---

# 📂 Project Structure

```text
URL-Shortener
│
├── backend
│   ├── config
│   ├── controllers
│   ├── database
│   ├── middleware
│   ├── routes
│   ├── utils
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   ├── .env
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/snehahaseja-code/CodeAlpha_URLShortener.git
```

---

## 2. Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Install dependencies.

```bash
npm install
```

Create a `.env` file.

```env
PORT=5000
BASE_URL=http://localhost:5000
```

Start the backend server.

```bash
npm start
```

or

```bash
npm run dev
```

---

## 3. Frontend Setup

Open another terminal.

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run the development server.

```bash
npm run dev
```

The frontend will open in your browser (usually at `http://localhost:5173`).

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/shorten` | Create a shortened URL |
| GET | `/api/urls` | Retrieve all shortened URLs |
| DELETE | `/api/urls/:id` | Delete a shortened URL |
| GET | `/:shortCode` | Redirect to the original URL |

---

# 📊 Database

The application uses **SQLite** for persistent storage.

Each URL record stores:

- Original URL
- Short Code
- Custom Alias (if provided)
- Generated Short URL
- Click Count
- Creation Date

---

# 🧪 API Testing

The backend APIs were tested using **Postman**.

Tested functionalities include:

- URL Shortening
- Custom Alias Creation
- URL Listing
- URL Deletion
- URL Redirection
- Click Count Tracking

---

# 🚀 Future Improvements

- QR Code Generation
- URL Expiration Support
- User Authentication
- Search & Filter URLs
- Advanced Analytics Dashboard
- Export URL History
- URL Categories
- Custom Themes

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

**Project:** URL Shortener Web Application

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

---

<div align="center">

Made with ❤️ by **Sneha Haseja**

</div>