# Student Management System

A full-stack web application to manage student records securely. Users can register, log in, add students, view records, update student details, delete records, and search student information.

## Features

- User Registration and Login
- JWT-based Authentication
- Add, View, Update and Delete Student Records
- Search students by name, email, course or city
- User-specific student records
- External REST Countries API integration
- API rate limiting
- Error handling and validation

## Technologies Used

**Frontend**
- React.js
- Vite
- Bootstrap
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

**External API**
- REST Countries API

## Project Structure

```text
Task-7/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Task-7
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
REST_COUNTRIES_API_KEY=your_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Advanced API Features

- **External API Integration:** REST Countries API is used to retrieve country information.
- **Rate Limiting:** Limits repeated API requests to help prevent excessive usage.
- **Error Handling:** Handles invalid country requests and API errors.
- **OAuth 2.0:** OAuth concepts were investigated as part of the assignment. OAuth authentication is not implemented in this project.

## Security

- Password-based user authentication.
- JWT-protected student routes.
- User-specific access to student records.
- Environment variables for sensitive configuration.

## Project Status

Completed the main Student Management System functionality and tested CRUD operations, authentication, external API integration, rate limiting and error handling.

## Internship Task

Cognifyz Technologies – Full Stack Development Internship

**Level:** 4  
**Task:** 7 – Advanced API Usage and External API Integration