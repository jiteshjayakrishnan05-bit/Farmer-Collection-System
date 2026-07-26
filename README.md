# Farmer Collection System

A Full Stack Farmer Collection Management System built using **Node.js, Express.js, MySQL, HTML, CSS, and JavaScript**.

This application helps manage farmer produce collections by allowing users to add, update, delete, search, and filter collection records through an intuitive dashboard.

---

# Features

- Add new collection records
- Edit existing records
- Delete records with confirmation
- Search by farmer name or produce
- Filter by payment status
- Dashboard with live statistics
- Pagination
- Toast notifications
- Dark mode
- Responsive design
- RESTful API
- MySQL database integration

---

# Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Tools
- Postman
- Git
- GitHub
- VS Code

---

# Project Structure

```text
backend/
frontend/
database/
postman/
README.md
```

---

# Installation

## Clone the repository

```bash
git clone https://github.com/your-username/Farmer-Collection-System.git
```

## Navigate to backend

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=farmerdb
PORT=3000
```

## Start the server

```bash
npm run dev
```

Open the frontend by launching:

```
frontend/index.html
```

---

# Database Setup

Import the SQL script:

```
database/farmerdb.sql
```

This will create:

- Database
- Tables
- Sample Data

---

# API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/collections | Get all collections |
| GET | /api/collections/:id | Get collection by ID |
| POST | /api/collections | Add collection |
| PUT | /api/collections/:id | Update collection |
| DELETE | /api/collections/:id | Delete collection |

---



# Future Improvements

- Authentication (Login & Registration)
- Farmer Management Module
- CSV Export
- Reports
- Charts & Analytics
- PDF Invoice Generation
- Cloud Deployment

---

#  Author

**Jitesh J**

Built as a learning project to practice Full Stack Web Development using Node.js, Express.js and MySQL.

---

