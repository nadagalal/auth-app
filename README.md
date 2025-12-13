# Auth App

A secure authentication and user management API built with NestJS, featuring JWT-based authentication with httpOnly cookies, MongoDB integration, and comprehensive API documentation.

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

- **Node.js** (v20.19 or higher)
- **npm** (v10 or higher)
- **MongoDB** (running locally or connection string)
- **Docker** (If you will run app using docker)

## Installation

1. **Clone the repository**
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

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system or use a cloud MongoDB instance.

## Running the Application

### Development Mode
```bash
npm run start:dev
```

## Docker Mode

You can run Docker Locally By running docker-compose-up
This will run 2 containers for the backend and mongodb.

## API Documentation

Once the application is running, access the interactive Swagger documentation at:

**http://localhost:3000/api/docs**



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


