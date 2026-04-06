# Secure File Hosting Web Application

## Project Overview
This project is a secure full-stack web application that allows users to register, log in, upload files, view all uploaded files, view their own uploaded files, and delete only their own files.

The application was built as a final project for Internet Tools. The frontend communicates with the backend through REST API endpoints using JavaScript `fetch()`.

---

## Features

- User registration with unique username, email, and password
- User login with JWT authentication
- Secure token-based access to protected routes
- File upload for authenticated users
- File type restriction to `.pdf` and `.mp4`
- Maximum upload size of 20 MB
- Public Downloads page showing files from all users
- My Files page showing only files uploaded by the logged-in user
- Delete functionality allowing users to remove only their own files
- File metadata stored in MongoDB
- Uploaded files stored in the `/uploads` directory

---

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer

---

## Folder Structure

```text
secure-file-hosting/
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── uploads/
│ ├── .env
│ ├── package.json
│ └── server.js
│
├── frontend/
│ ├── register.html
│ ├── login.html
│ ├── upload.html
│ ├── downloads.html
│ ├── my-files.html
│ ├── register.js
│ ├── login.js
│ ├── upload.js
│ ├── downloads.js
│ ├── my-files.js
│ └── styles.css
│
├── uploads/
├── .gitignore
└── README.md