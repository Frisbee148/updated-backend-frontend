# MERN Backend API

A complete MERN stack backend with Express.js, MongoDB, and JWT authentication.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- MongoDB Atlas integration
- CORS enabled for frontend integration
- Input validation and error handling

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/your_database?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

### 3. Run the Server

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication Routes

#### POST /api/auth/register

Register a new user.

**Request Body:**

```json
{
  "sponsorId": "SP001",
  "name": "John Doe",
  "mobile": "1234567890",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user_id",
      "sponsorId": "SP001",
      "name": "John Doe",
      "mobile": "1234567890"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST /api/auth/login

Login with mobile number and password.

**Request Body:**

```json
{
  "mobile": "1234567890",
  "password": "password123"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_id",
      "sponsorId": "SP001",
      "name": "John Doe",
      "mobile": "1234567890"
    },
    "token": "jwt_token_here"
  }
}
```

## Project Structure

```
backend/
├── models/
│   └── User.js          # User model with password hashing
├── routes/
│   └── auth.js          # Authentication routes
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── server.js            # Main server file
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcrypt**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables
- **nodemon**: Development server (dev dependency)

## Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT token-based authentication
- Input validation and sanitization
- CORS configuration for frontend integration
- Environment variables for sensitive data

## Error Handling

The API includes comprehensive error handling for:

- Validation errors
- Authentication failures
- Database connection issues
- General server errors

All errors return consistent JSON responses with appropriate HTTP status codes.
