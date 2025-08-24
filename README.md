# LMS Backend

A simple **Library Management System Backend** built with **Node.js**, **Express**, **TypeScript**, and **MongoDB**.

---

## Features

- Add, update, delete, and fetch books
- Borrow books
- View summary of borrowed books
- Input validation

---

## Tech Stack

- **Node.js**
- **Express**
- **TypeScript**
- **MongoDB + Mongoose**
- **Zod (validation)**

---

## Project Structure

```
lms-api/
├── src/
│ ├── app/
│ │ ├── controllers/ # Route handlers
│ │ ├── interfaces/ # TypeScript interfaces
│ │ ├── models/ # Mongoose models
│ │ ├── routes/ # Express routes
│ │ └── utils/ # Helper functions
│ ├── app.ts # Express app setup
│ └── server.ts # Server and MongoDB connection
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/lms-backend.git
cd lms-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory and add:

```bash
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace _'your_mongodb_connection_string'_ with your actual MongoDB URI.

### 4. Start the development server

```bash
npm run dev
```

The server will start on: `http://localhost:5000`

---

## API Endpoints

### Root

GET `/`

Check if the server is running.

---

### Books

#### GET `/api/books`

Retrieve all books (with optional filters).

**Query Parameters:**

- `filter`: Genre filter
- `sortBy`: Field to sort by (default: `createdAt`)
- `sort`: `asc` or `desc` (default: `asc`)
- `limit`: Number of results (default: 10)

---

#### GET `/api/books/:bookId`

Get a specific book by ID.

---

#### POST `/api/books`

Create a new book.

**Sample JSON:**

```json
{
  "title": "The Theory of Everything",
  "author": "Stephen Hawking",
  "genre": "SCIENCE",
  "isbn": "9780553380163",
  "description": "An overview of cosmology and black holes.",
  "copies": 5,
  "available": true
}
```

---

#### PUT `/api/books/:bookId`

Update a book by ID.

---

#### DELETE `/api/books/:bookId`

Delete a book by ID.

---

### Borrow

#### POST `/api/borrow`

Borrow a book.

**Sample JSON:**

```json
{
  "book": "64ab3f9e2a4b5c6d7e8f9012",
  "quantity": 2,
  "dueDate": "2025-07-18T00:00:00.000Z"
}
```

---

#### GET `/api/borrow`

View summary of all borrowed books.

---

## Scripts

- `npm run dev` – Start server with nodemon
- `npm run build` – Compile TypeScript to JS
- `npm start` – Run compiled code

---