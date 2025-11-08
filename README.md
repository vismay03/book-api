# Book Management REST API

A production-ready RESTful API built using **Node.js**, **Express.js**, **MongoDB (Mongoose)**, and **JWT Authentication**.  
This project demonstrates secure user authentication, CRUD operations, and clean code structure for scalable backend development.

---

## Features

- Full CRUD operations for book records  
- User authentication with **JWT**  
- Password hashing with **bcrypt**  
- MongoDB integration using **Mongoose**  
- Protected routes with middleware  
- `.env` configuration for security  

---

## Tech Stack

| Layer | Technology |
|:------|:------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB (via Mongoose) |
| Auth | JWT (JSON Web Token) |
| Security | bcrypt.js |

---

## Folder Structure

```text
book-api
┣ models
┃ ┣ Book.js
┃ ┗ User.js
┣ routes
┃ ┣ authRoutes.js
┃ ┗ bookRoutes.js
┣ middleware
┃ ┗ authMiddleware.js
┣ index.js
┣ .env
┣ package.json
┗ README.md
```

---

## Installation

Clone this repo and install dependencies:

```bash
git clone https://github.com/vismay03/book-api.git
cd book-api
npm install
```

## Create a .env file in the root directory

```text
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Run the development server

```bash
npm run dev
```

Server will start at: <http://localhost:3000>
