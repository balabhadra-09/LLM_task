 # Mentora Backend API

A Node.js + Express backend built for the Mentora backend assignment.
This project provides authentication, student management, lesson and session management, booking functionality, and LLM-powered text summarization.

The API follows a RESTful structure and uses MongoDB for data storage with JWT-based authentication.

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* JWT Authentication
* OpenRouter (LLM Integration)

---

# Features

Authentication System
Student Management
Lesson Creation (Mentor only)
Session Management
Booking System
LLM Text Summarization API

---

# Project Setup

## 1. Clone Repository

```bash
git clone <your-repository-url>
cd mentora-backend
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mentora
JWT_SECRET_KEY=your_secret_key
OPENAI_API_KEY=your_openrouter_api_key
```

Variable Explanation

PORT → Server running port
MONGO_URI → MongoDB connection string
JWT_SECRET_KEY → JWT authentication secret key
OPENAI_API_KEY → OpenRouter API key used for LLM summarization

---

## 4. Run the Server

```bash
npm run dev
```

Server will run at:

```
http://localhost:5000
```

---

# Base API URL

```
http://localhost:5000/api
```

All endpoints begin with `/api`.

---

# Authentication APIs

## Signup

POST

```
/api/auth/signup
```

Payload

```json
{
  "email": "mentor@gmail.com",
  "full_name": "Mentor User",
  "role": "mentor",
  "password": "123456"
}
```

Response

```json
{
  "success": true,
  "message": "User created successfully"
}
```

---

## Login

POST

```
/api/auth/login
```

Payload

```json
{
  "email": "mentor@gmail.com",
  "password": "123456"
}
```

Response

```json
{
  "success": true,
  "token": "JWT_TOKEN"
}
```

---

## Get Logged-in User

GET

```
/api/auth/me
```

Header

```
Authorization: Bearer TOKEN
```

Response

```json
{
  "id": "USER_ID",
  "email": "mentor@gmail.com",
  "role": "mentor"
}
```

---

# Student APIs

## Create Student

POST

```
/api/create_student
```

Header

```
Authorization: Bearer TOKEN
```

Payload

```json
{
  "name": "Rahul",
  "age": 12
}
```

Response

```json
{
  "success": true,
  "message": "Student created successfully"
}
```

---

## Get Students

GET

```
/api/get_students
```

Header

```
Authorization: Bearer TOKEN
```

Response

```json
[
  {
    "id": "STUDENT_ID",
    "name": "Rahul",
    "age": 12
  }
]
```

---

# Lesson API

## Create Lesson

POST

```
/api/create_lession
```

Header

```
Authorization: Bearer TOKEN
```

Payload

```json
{
  "title": "Math Basics",
  "description": "Introduction to algebra and numbers"
}
```

Note: Only mentors can create lessons.

---

# Session APIs

## Create Session

POST

```
/api/create_session
```

Header

```
Authorization: Bearer TOKEN
```

Payload

```json
{
  "lessonId": "LESSON_ID",
  "date": "2026-03-10",
  "topic": "Algebra",
  "summary": "Introduction to algebra"
}
```

Response

```json
{
  "success": true,
  "message": "Session created successfully"
}
```

---

## Get Sessions by Lesson

GET

```
/api/lessons/:id/sessions
```

Example

```
/api/lessons/65a23b23/sessions
```

Header

```
Authorization: Bearer TOKEN
```

---

# Booking API

## Create Booking

POST

```
/api/create_booking
```

Header

```
Authorization: Bearer TOKEN
```

Payload

```json
{
  "studentId": "STUDENT_ID",
  "sessionId": "SESSION_ID"
}
```

Response

```json
{
  "success": true,
  "message": "Booking created successfully"
}
```

---

# LLM Text Summarization API

This endpoint summarizes long text using an LLM via OpenRouter.

## Summarize Text

POST

```
/api/summarize
```

Payload

```json
{
"text":"Artificial intelligence is transforming industries by improving automation, efficiency, and decision-making across healthcare, finance, and education."
}
```

Response

```json
{
  "success": true,
  "summary": "- AI improves automation\n- increases efficiency\n- enhances decision making\n- used in healthcare, finance and education",
  "model": "openai/gpt-3.5-turbo"
}
```

---

# Validation Rules

For the summarization endpoint:

Minimum text length → 50 characters
Maximum text length → 10000 characters

Error responses

400 → Invalid input
413 → Text too large
500 → LLM service error

---

# Authentication

Protected routes require a valid JWT token.

Example header

```
Authorization: Bearer TOKEN
```

Middleware used

```
verifyToken
```

---

# Project Structure

```
controllers/
models/
routes/
middlewares/
config/
app.js
```

---

# Development Command

Start the server

```
npm run dev
```

---

# Author

Backend Assignment for Mentora
Implemented using Node.js, Express, MongoDB, JWT authentication and OpenRouter LLM integration.

 
OPENAI_API_KEY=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     