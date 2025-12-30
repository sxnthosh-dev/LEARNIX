# E-Learning Platform Backend

A robust backend API for an E-Learning platform built with Node.js, Express, and MongoDB. Features JWT authentication, role-based access control, and comprehensive course management.

## Features

- 🔐 **JWT Authentication** - Secure token-based authentication
- 👥 **Role-based Access Control** - Student, Educator, and Admin roles
- 📚 **Course Management** - Create, update, and manage courses
- 🎓 **Enrollment System** - Students can enroll in courses
- ⭐ **Rating & Reviews** - Course rating and review system
- 📊 **Progress Tracking** - Track student progress through courses
- 📧 **Email Verification** - Email verification for new users
- 🛡️ **Security** - Rate limiting, data sanitization, CORS, Helmet
- 📝 **Input Validation** - Comprehensive input validation with express-validator

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Email**: Nodemailer
- **Validation**: express-validator
- **Security**: Helmet, CORS, Rate Limiting, XSS protection

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-learning-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=5000

   # Database
   MONGODB_URI=mongodb://localhost:27017/elearning

   # JWT
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   JWT_REFRESH_SECRET=your-refresh-token-secret
   JWT_REFRESH_EXPIRE=30d

   # Email Configuration
   EMAIL_SERVICE=gmail
   EMAIL_USERNAME=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_FROM=your-email@gmail.com

   # Client URL
   CLIENT_URL=http://localhost:5173
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system.

5. **Run the application**
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email` - Verify email address
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:userId` - Get user by ID
- `PUT /api/users/:userId` - Update user
- `PATCH /api/users/:userId/approve-educator` - Approve educator (Admin only)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:courseId` - Get course by ID
- `POST /api/courses` - Create course (Educator/Admin)
- `PUT /api/courses/:courseId` - Update course (Educator/Admin)
- `DELETE /api/courses/:courseId` - Delete course (Educator/Admin)
- `POST /api/courses/enroll` - Enroll in course
- `POST /api/courses/:courseId/rate` - Rate course
- `PUT /api/courses/:courseId/lessons/:lessonId/progress` - Update lesson progress
- `GET /api/courses/user/enrolled` - Get enrolled courses
- `GET /api/courses/user/instructor` - Get instructor's courses

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js              # Database connection
│   │   └── env.js             # Environment variables
│   ├── middlewares/
│   │   ├── auth.middleware.js     # Authentication middleware
│   │   ├── error.middleware.js    # Error handling
│   │   ├── role.middleware.js     # Role-based access control
│   │   └── validation.middleware.js # Input validation
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.model.js
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.validation.js
│   │   ├── users/
│   │   │   ├── user.controller.js
│   │   │   ├── user.model.js
│   │   │   ├── user.routes.js
│   │   │   ├── user.service.js
│   │   │   └── user.validation.js
│   │   └── courses/
│   │       ├── course.controller.js
│   │       ├── course.model.js
│   │       ├── course.routes.js
│   │       ├── course.service.js
│   │       └── course.validation.js
│   ├── utils/
│   │   ├── hash.js           # Password hashing utilities
│   │   ├── jwt.js            # JWT utilities
│   │   ├── response.js       # Response utilities
│   │   └── token.js          # Token management
│   ├── index.js              # Application entry point
│   └── server.js             # Server configuration
├── .env                      # Environment variables
├── package.json
└── README.md
```

## User Roles

1. **Student** - Can enroll in courses, view progress, rate courses
2. **Educator** - Can create and manage their courses, view enrolled students
3. **Admin** - Full access to all features, user management, approve educators

## Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: Prevents brute force attacks
- **Data Sanitization**: Prevents NoSQL injection and XSS attacks
- **Input Validation**: Comprehensive validation using express-validator
- **Password Hashing**: bcryptjs for secure password storage
- **JWT Tokens**: Secure token-based authentication

## Development

### Available Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Check code style
- `npm run lint:fix` - Fix code style issues

### Code Style

This project uses ESLint for code linting. Make sure to run `npm run lint` before committing.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.