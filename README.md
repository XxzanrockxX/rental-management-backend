# Rental Management - Backend

REST API for **Advance Rent a Car**, a vehicle rental management system focused on employee authentication, customer management, vehicle registration, and rental contract administration.

## Technologies

- **Node.js** - JavaScript runtime.
- **Express 5** - REST API framework.
- **MongoDB Atlas** - Cloud database.
- **Mongoose** - MongoDB object modeling.
- **JSON Web Tokens (JWT)** - Authentication and authorization.
- **bcryptjs** - Password hashing.
- **Joi** - Request data validation.
- **dotenv** - Environment variable management.

## Features

### Authentication
- Employee registration.
- Employee login using email and password.
- JWT-based authentication.
- Protected API endpoints.

### Customer Management
- Register customers.
- Retrieve all registered customers.
- Search customers by national ID number.
- Validate customer information and prevent duplicate national IDs.

### Vehicle Management
- Register vehicles.
- Retrieve all registered vehicles.
- Search vehicles by license plate.
- Validate vehicle information and prevent duplicate license plates.
- Manage vehicle active status.

### Rental Contract Management
- Create rental contracts associated with customers and vehicles.
- Automatically associate contracts with the authenticated employee.
- Store customer and vehicle information snapshots.
- Record departure and arrival dates, times, and mileage.
- Record vehicle equipment, fuel level, and damage markers.
- Store destination and travel recommendation information.
- Retrieve contracts belonging to the authenticated employee.
- Restrict access to contracts created by other employees.

## Requirements

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance.

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/XxzanrockxX/rental-management-backend.git
   ```

2. Navigate to the project directory:

   ```bash
   cd rental-management-backend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create your environment file:

   ```bash
   cp .env.example .env
   ```

5. Configure the environment variables in `.env`.

6. Start the development server:

   ```bash
   npm run dev
   ```

The API will be available at:

`http://localhost:3000`

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `NODE_ENV` | Application environment | `development` |
| `PORT` | Server port | `3000` |
| `MONGODB_URI` | MongoDB connection string | Your MongoDB URI |
| `JWT_SECRET` | Secret key used to sign JWTs | A secure random string |
| `CLIENT_URL` | Frontend origin allowed by CORS | `http://localhost:5173` |

**Important:** Never commit your `.env` file or expose your database credentials or JWT secret.

## API Endpoints

All API routes use the `/api` prefix.

### Health Check

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/health` | Check API availability | No |

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register an employee | No |
| POST | `/api/auth/login` | Authenticate an employee | No |
| GET | `/api/auth/me` | Get authenticated employee information | Yes |

### Customers

All customer endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/customers` | Register a customer |
| GET | `/api/customers` | Retrieve all customers |
| GET | `/api/customers/:nationalId` | Find a customer by national ID |

### Vehicles

All vehicle endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/vehicles` | Register a vehicle |
| GET | `/api/vehicles` | Retrieve all vehicles |
| GET | `/api/vehicles/:plate` | Find a vehicle by license plate |

### Rental Contracts

All contract endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contracts` | Create a rental contract |
| GET | `/api/contracts` | Retrieve contracts belonging to the authenticated employee |
| GET | `/api/contracts/:id` | Retrieve a specific contract belonging to the authenticated employee |

## Authentication

Protected endpoints require a valid JWT access token.

Include the token in the HTTP request header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The token is obtained through the login endpoint.

Each contract is automatically associated with the authenticated employee. The API uses this identity to restrict access to that employee's contracts.

## Running Tests

The project uses Node.js's built-in test runner.

Run all automated tests:

```bash
npm test
```

The validation test suites cover:

- Customer data validation.
- Vehicle data validation.
- Rental contract data validation.

## Code Quality

Run ESLint to check the code:

```bash
npm run lint
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with automatic restarts |
| `npm start` | Start the production server |
| `npm test` | Run automated tests |
| `npm run lint` | Run ESLint |

## Project Status

**In development.**

The backend currently includes employee authentication, customer management, vehicle management, rental contract management, request validation, and automated validation tests.

Additional functionality, including year and period management and advanced contract search, is planned for future development.

## License

This project is currently licensed under the ISC license.