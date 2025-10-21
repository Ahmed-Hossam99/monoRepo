# Virtual Machine Management Platform

A microservices-based platform for managing virtual machines built with NestJS and MongoDB.

## Architecture Overview

This platform consists of the following microservices:

1. **Auth Service** - Handles user authentication and authorization
2. **Machine Service** - Manages virtual machine lifecycle
3. **API Gateway** - Client-facing endpoints that route requests to appropriate services

## Technology Stack

- **Framework**: NestJS with Express
- **Database**: MongoDB with Mongoose
- **Communication**: REST API
- **Authentication**: JWT with access/refresh tokens

## Project Structure

```
vm-management-platform/
├── apps/
│   ├── api-gateway/       # API Gateway service
│   ├── auth-service/      # Authentication service
│   └── machine-service/   # VM management service
├── libs/                  # Shared libraries
│   ├── common/            # Common utilities and interfaces
│   └── database/          # Database connections and schemas
└── package.json           # Root package.json
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Start all services: `npm run start:dev`

## API Endpoints

### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login with credentials

### Virtual Machine Management

- `POST /machines` - Create new virtual machine
- `GET /machines` - Get user's virtual machines (with pagination)

## Service Communication

Services communicate via HTTP REST APIs. The API Gateway routes client requests to the appropriate service.
