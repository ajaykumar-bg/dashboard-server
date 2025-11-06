# PowerBI Dashboard Server

Express.js server with MongoDB integration for the PowerBI Dashboard application.

## Features

- **Express.js** server with security middleware
- **MongoDB** integration with Mongoose ODM
- **Azure Cosmos DB** support for MongoDB API
- **CORS** enabled for cross-origin requests
- **Rate limiting** for API protection
- **Error handling** with detailed logging
- **Health check** endpoint
- **Dashboard configuration** CRUD operations

## API Endpoints

### Health Check

- `GET /api/health` - Server health status

### Dashboard Configuration

- `GET /api/dashboard` - Get active dashboard configuration
- `POST /api/dashboard` - Save dashboard configuration
- `GET /api/dashboard/history` - Get configuration history (paginated)
- `DELETE /api/dashboard/:id` - Delete a configuration

## Environment Variables

Create a `.env` file in the server directory with the following variables:

```env
# Environment
NODE_ENV=development
PORT=3001

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/powerbi-dashboard

# For Azure Cosmos DB:
# MONGO_URI=mongodb://<account>:<password>@<account>.mongo.cosmos.azure.com:10255/powerbi-dashboard?ssl=true&replicaSet=globaldb&retrywrites=false&maxIdleTimeMS=120000&appName=@<account>@

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
JWT_SECRET=your-jwt-secret-key-here
```

## Installation

1. Install server dependencies:

   ```bash
   npm run install-server
   ```

2. Set up environment variables:

   ```bash
   cp server/.env.example server/.env
   # Edit the .env file with your configuration
   ```

3. Start the development server:
   ```bash
   npm run server
   ```

## Development

### Running Both Client and Server

```bash
npm run dev
```

This will start both the React client (port 3000) and Express server (port 3001) concurrently.

### Server Only

```bash
npm run server
```

### MongoDB Setup

#### Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Use default connection: `mongodb://localhost:27017/powerbi-dashboard`

#### Azure Cosmos DB for MongoDB API

1. Create an Azure Cosmos DB account with MongoDB API
2. Get the connection string from Azure portal
3. Update `MONGO_URI` in `.env` file

## Project Structure

```
server/
├── config/
│   └── database.js          # MongoDB connection setup
├── controllers/
│   └── dashboardController.js # Dashboard API controllers
├── middleware/
│   └── errorMiddleware.js   # Error handling middleware
├── models/
│   └── DashboardConfig.js   # Dashboard configuration schema
├── routes/
│   └── dashboard.js         # Dashboard API routes
├── .env                     # Environment variables
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies and scripts
└── server.js               # Main server file
```

## Database Schema

The dashboard configuration is stored with the following structure:

```javascript
{
  techDebt: { ... },
  appRat: { ... },
  aiIndex: { ... },
  vulnerabilities: { ... },
  serviceScopes: { ... },
  sqlOptimization: { ... },
  operationMetrics: { ... },
  productRoadmap: {
    items: [...],
    details: [...]
  },
  version: "1.0.0",
  isActive: true,
  createdAt: Date,
  updatedAt: Date
}
```

Only one configuration can be active at a time. When saving a new configuration, all previous configurations are marked as inactive.

## Security Features

- **Helmet.js** for security headers
- **CORS** protection
- **Rate limiting** per IP
- **Input validation** with Mongoose schemas
- **Error sanitization** in production

## Logging

The server provides detailed console logging with emojis for better visibility:

- 🚀 Server startup
- 📊 API requests
- ✅ Successful operations
- ❌ Errors
- ⚠️ Warnings

## Error Handling

All API responses follow a consistent format:

```javascript
{
  success: boolean,
  message: string,
  data: object | null,
  errors?: array // For validation errors
}
```

## Contributing

1. Make sure to follow the existing code style
2. Add proper error handling for new endpoints
3. Update this README when adding new features
4. Test with both local MongoDB and Azure Cosmos DB
