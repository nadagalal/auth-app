# Auth App

A secure authentication and user management API built with NestJS, featuring JWT-based authentication with httpOnly cookies, MongoDB integration, and comprehensive API documentation.

## Features

- 🔐 **JWT Authentication** - Secure token-based authentication with httpOnly cookies
- 👤 **User Management** - Complete user registration, login, and profile management
- 🛡️ **Password Security** - Bcrypt hashing with salt rounds
- 📝 **API Documentation** - Interactive Swagger/OpenAPI documentation
- ✅ **Input Validation** - Request validation using class-validator
- 🗄️ **MongoDB Integration** - Mongoose ODM for database operations
- 🔒 **Protected Routes** - JWT guards for securing endpoints
- 🍪 **Cookie-based Auth** - Secure httpOnly cookies for token storage
- 📊 **Logging** - Winston-based logging system
- 🌐 **CORS Support** - Configurable CORS for frontend integration

## Tech Stack

- **Framework:** NestJS 11.x
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** Passport.js (JWT & Local strategies)
- **Validation:** class-validator, class-transformer
- **Documentation:** Swagger/OpenAPI
- **Security:** bcrypt, httpOnly cookies
- **Logging:** Winston

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20 or higher recommended)
- **npm** (v10 or higher)
- **MongoDB** (running locally or connection string)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd auth-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   MONGO_URI=mongodb://localhost:27017/auth-app
   LOGGING_LEVEL=info
   FRONTEND_URL=http://localhost:3001
   ```

   **Important:** 
   - Replace `JWT_SECRET` with a strong, random string
   - Update `MONGO_URI` with your MongoDB connection string
   - Set `FRONTEND_URL` to your frontend application URL

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system or use a cloud MongoDB instance.

## Running the Application

### Development Mode
```bash
npm run start:dev
```

The application will start in watch mode, automatically reloading on file changes.

### Production Mode
```bash
# Build the application
npm run build

# Start in production mode
npm run start:prod
```

### Debug Mode
```bash
npm run start:debug
```

## API Documentation

Once the application is running, access the interactive Swagger documentation at:

**http://localhost:3000/api/docs**

The Swagger UI provides:
- Complete API endpoint documentation
- Request/response schemas
- Try-it-out functionality
- Authentication testing with cookies

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Register a new user | No |
| POST | `/auth/signin` | Login with email and password | No |
| POST | `/auth/logout` | Logout current user | No |
| GET | `/auth/me` | Get current authenticated user | Yes |

### Users

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/users` | Create a new user | Yes |
| GET | `/users/:id` | Get user profile by ID | Yes |

## Authentication Flow

### 1. User Registration/Login
- User sends credentials to `/auth/signup` or `/auth/signin`
- Server validates credentials
- JWT token is generated and stored in an httpOnly cookie
- User data is returned

### 2. Authenticated Requests
- Browser automatically sends the JWT cookie with each request
- JWT guard validates the token
- Protected endpoints access user information from `req.user`

### 3. Getting Current User
- Call `/auth/me` endpoint
- Server fetches full user data from database
- Returns complete user profile

### 4. Logout
- Call `/auth/logout` endpoint
- Server clears the JWT cookie
- User session is terminated

## Project Structure

```
src/
├── auth/                    # Authentication module
│   ├── dto/                 # Data transfer objects
│   │   ├── sign-in.dto.ts
│   │   └── sign-up.dto.ts
│   ├── guards/              # Authentication guards
│   │   ├── jwt-auth.guard.ts
│   │   └── local-auth.guard.ts
│   ├── strategies/          # Passport strategies
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   ├── interfaces/          # TypeScript interfaces
│   ├── auth.controller.ts  # Auth endpoints
│   └── auth.service.ts      # Auth business logic
├── users/                   # User management module
│   ├── dto/
│   ├── schemas/             # Mongoose schemas
│   ├── users.controller.ts
│   └── users.service.ts
├── common/                  # Shared utilities
│   ├── exceptions/          # Exception filters
│   ├── interceptors/        # Request/response interceptors
│   └── validators/          # Custom validators
├── config/                  # Configuration
│   └── app-config.ts        # App configuration schema
├── logging/                 # Logging service
├── app.module.ts            # Root module
└── main.ts                  # Application entry point
```

## Available Scripts

| Script | Description |
|-------|-------------|
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start` | Start the application |
| `npm run start:dev` | Start in development mode (watch) |
| `npm run start:debug` | Start in debug mode |
| `npm run start:prod` | Start in production mode |
| `npm run lint` | Run ESLint and fix issues |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:cov` | Run tests with coverage |
| `npm run test:e2e` | Run end-to-end tests |

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Server port | No | 3000 |
| `JWT_SECRET` | Secret key for JWT signing | Yes | - |
| `MONGO_URI` | MongoDB connection string | Yes | - |
| `LOGGING_LEVEL` | Winston logging level | Yes | - |
| `FRONTEND_URL` | Frontend application URL for CORS | Yes | - |

## Password Requirements

User passwords must meet the following criteria:
- Minimum 8 characters
- At least 1 number
- At least 1 symbol
- At least 1 letter

## Security Features

- **httpOnly Cookies** - Prevents XSS attacks by making cookies inaccessible to JavaScript
- **SameSite Strict** - Prevents CSRF attacks
- **Password Hashing** - Bcrypt with 12 salt rounds
- **JWT Tokens** - Stateless authentication
- **Input Validation** - All inputs validated using class-validator
- **CORS Protection** - Configurable origin restrictions

## Frontend Integration

When integrating with a frontend application:

1. **Set credentials in fetch requests:**
   ```javascript
   fetch('http://localhost:3000/auth/signin', {
     method: 'POST',
     credentials: 'include', // Important: include cookies
     headers: {
       'Content-Type': 'application/json',
     },
     body: JSON.stringify({ email, password }),
   });
   ```

2. **Check authentication on app load:**
   ```javascript
   // On app initialization
   fetch('http://localhost:3000/auth/me', {
     credentials: 'include',
   })
     .then(res => res.json())
     .then(user => setCurrentUser(user));
   ```

3. **Ensure CORS is configured** - Set `FRONTEND_URL` in your `.env` file

## Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

## Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running: `mongosh` or check MongoDB service
- Verify `MONGO_URI` is correct in `.env`
- Check network connectivity if using remote MongoDB

### JWT Authentication Not Working
- Verify `JWT_SECRET` is set in `.env`
- Check that cookies are being sent (use browser DevTools)
- Ensure `credentials: 'include'` is set in frontend requests

### CORS Issues
- Verify `FRONTEND_URL` matches your frontend application URL
- Check that `credentials: true` is set in CORS configuration

## License

This project is private and unlicensed.

## Support

For issues and questions, please open an issue in the repository.
