# Cognifyz Internship – Level 4 Task 8
## Advanced Server-Side Functionality

This project demonstrates advanced server-side functionality using Node.js, Express.js, Redis, and BullMQ.

## Features

### 1. Custom Middleware
- Implemented custom request logging middleware.
- Logs HTTP method, request URL, response status code, and response time.

### 2. Background Tasks and Job Processing
- Integrated BullMQ for background job processing.
- Used Redis as the queue connection.
- Created an email-processing job queue and worker.
- Jobs are processed asynchronously without blocking the API response.
- The current worker simulates email processing; it does not send real emails.

### 3. Server-Side Caching
- Integrated Redis for server-side response caching.
- Cached product data for 60 seconds.
- Implemented cache HIT and cache MISS handling.
- Reduces repeated processing for cached requests.

## Technologies Used

- Node.js
- Express.js
- Redis Cloud
- BullMQ
- ioredis
- JavaScript
- dotenv
- CORS

## Project Structure

```text
backend/
│
├── config/
│   └── redis.js
│
├── jobs/
│   ├── emailQueue.js
│   └── emailWorker.js
│
├── middleware/
│   ├── logger.js
│   └── cacheMiddleware.js
│
├── routes/
│   └── jobRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the Backend Folder

```bash
cd Level-4/Task-8/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=5000
REDIS_URL=your_redis_connection_url
```

Replace the Redis URL with your own Redis Cloud connection URL.

**Important:** Never upload your `.env` file or Redis credentials to GitHub.

### 5. Start the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server runs at:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| GET | `/api/test` | Test custom middleware |
| GET | `/api/products` | Fetch products with Redis caching |
| POST | `/api/jobs/send-email` | Add a background job |

## Testing Background Jobs

Send a POST request to:

```text
http://localhost:5000/api/jobs/send-email
```

Request body:

```json
{
  "email": "test@example.com",
  "message": "Welcome to Cognifyz Task 8!"
}
```

Expected response:

```json
{
  "success": true,
  "message": "Background job added successfully",
  "jobId": "1"
}
```

The worker processes the job asynchronously and displays the processing status in the server terminal.

## Testing Redis Caching

Open:

```text
http://localhost:5000/api/products
```

Check the server terminal for cache messages:

- `Cache MISS` – Data is not available in the cache.
- `Cache HIT` – Data is served from Redis cache.

The cache expiration time is 60 seconds.

## Learning Outcomes

- Understanding and implementing custom Express middleware.
- Learning asynchronous background job processing with BullMQ.
- Integrating Redis Cloud with a Node.js application.
- Implementing server-side caching.
- Understanding cache HIT and MISS behavior.
- Managing environment variables securely.

## Internship

**Organization:** Cognifyz Technologies  
**Program:** Full Stack Development Internship  
**Level:** Level 4  
**Task:** Task 8 – Advanced Server-Side Functionality

---

**Developed as part of the Cognifyz Full Stack Development Internship.**