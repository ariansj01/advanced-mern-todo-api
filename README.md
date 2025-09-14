Advanced MERN Stack Todo API

An advanced and optimized API for managing Todos with a MERN Stack architecture and high-level security and performance features.

📋 Table of Contents

Features

Technologies

Project Architecture

Installation & Setup

API Documentation

Security

Performance Optimization

Load Testing

Monitoring

Deployment

✨ Features
🔐 Advanced Security

Helmet.js: Full security headers

Rate Limiting: Smart request limiting

Slow Down: Slow down suspicious requests

CORS: Cross-Origin Request management

Input Validation: Full validation with Joi

Password Hashing: Secure password encryption with bcrypt

⚡ High Performance

Compression: Response compression up to 70%

MongoDB Indexing: Optimized search queries

Connection Pooling: Database connection management

Caching: Redis caching system

Event-Driven Architecture: Event-driven system design

📊 Monitoring & Logging

Morgan: Intelligent HTTP request logging

Health Check: System health monitoring

Error Handling: Comprehensive error management

Memory Monitoring: Memory usage tracking

🏗️ Advanced Architecture

Repository Pattern: Data access layer separation

Service Layer: Business logic handling

Controller Layer: Request management

Middleware Architecture: Modular middleware setup

Event Emitter: Event-driven system

🛠️ Technologies
Backend

Node.js (v18+) - Runtime environment

Express.js (v4.19.2) - Web framework

MongoDB (v8.18.1) - NoSQL database

Mongoose (v8.18.1) - ODM for MongoDB

Security & Performance

Helmet (v8.1.0) - Security headers

express-rate-limit (v8.1.0) - Rate limiting

express-slow-down (v1.6.0) - Slow down protection

compression (v1.7.4) - Response compression

bcrypt (v6.0.0) - Password hashing

Development & Testing

Morgan (v1.10.0) - HTTP request logger

Joi (v18.0.1) - Data validation

Artillery - Load testing

Cypress (v15.2.0) - E2E testing

Nodemon (v3.1.10) - Development server

Additional

Redis (v5.8.2) - Caching

CORS (v2.8.5) - Cross-origin resource sharing

express-async-errors - Async error handling

🏗️ Project Architecture
src/
├── controllers/          # API controllers
│   ├── todo.controller.js
│   └── user.controller.js
├── middlewares/          # Security and performance middleware
│   ├── compression.js    # Response compression
│   ├── cors.js          # CORS configuration
│   ├── errorHandler.js  # Error handling
│   ├── healthCheck.js   # Health check endpoint
│   ├── logging.js       # Request logging
│   ├── rateLimit.js     # Rate limiting
│   ├── security.js      # Security headers
│   ├── slowDown.js      # Slow down protection
│   └── validation.js    # Input validation
├── models/              # MongoDB models
│   ├── todo.model.js
│   └── user.model.js
├── repositories/        # Data access layer
│   ├── config.js        # MongoDB connection
│   ├── todo.repository.js
│   └── user.repository.js
├── services/            # Business logic layer
│   ├── todo.service.js
│   └── user.service.js
├── utils/               # Utility helpers
│   ├── eventListeners.js # Event listeners
│   ├── response.js      # Response helpers
│   ├── todoEmitter.js   # Event emitter
│   └── validation.js    # Validation helpers
└── router.js            # Route definitions

🚀 Installation & Setup
Prerequisites

Node.js (v18 or higher)

MongoDB (v5.0 or higher)

Redis (optional - for caching)

1. Clone the Repository
git clone <repository-url>
cd adv-mern

2. Install Dependencies
npm install

3. Set Environment Variables
cp env.example .env


Edit the .env file:

PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/Todo
JWT_SECRET=your-super-secret-jwt-key-here

4. Start MongoDB
# Windows
mongod

# macOS/Linux
sudo systemctl start mongod

5. Start Redis (Optional)
# Windows
redis-server

# macOS
brew services start redis

# Linux
sudo systemctl start redis

6. Run the Project
# Development
npm run dev

# Production
npm start

📚 API Documentation
Base URL
http://localhost:3000/api

Health Check
GET /health

Todo Endpoints
Get All Todos
GET /api/todos

Get Todo by ID
GET /api/todos/:id

Create a New Todo
POST /api/todos
Content-Type: application/json

{
  "title": "Todo title",
  "done": false
}

Update Todo
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "done": true
}

Delete Todo
DELETE /api/todos/:id

Get Todos by Status
GET /api/todos/status?done=true

Todo Count
GET /api/todos/count

User Endpoints
Get All Users
GET /api/users

Create a New User
POST /api/users
Content-Type: application/json

{
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123"
}

🔐 Security
Security Headers

Content Security Policy (CSP): Protection against XSS

HTTP Strict Transport Security (HSTS): Enforce HTTPS

X-Frame-Options: Protection against clickjacking

X-Content-Type-Options: Prevent MIME sniffing

Rate Limiting

Window: 15 minutes

Max Requests: 1000 requests

Slow Down: After 50 requests

Input Validation

Joi Schema: Full validation

Sanitization: Sanitizing inputs

Type Checking: Data type checks

⚡ Performance Optimization
Compression

Gzip Compression: Reduces response size by 70%

Threshold: Only files > 1KB

Level: 6 (balance between speed and compression)

Database Optimization

Indexing: Indexed important fields

Connection Pooling: Connection management

Query Optimization: Query efficiency

Caching

Redis: Caching frequently used data

TTL: 60 seconds

Memory Management: Memory optimization

🧪 Load Testing
Install Artillery
npm install -g artillery

Run Tests
# Test without Rate Limiting
artillery run load-test-no-limit.yml

# Test with Rate Limiting
artillery run load-test-with-rate-limit.yml

Expected Results

Response Time: < 5ms

Throughput: > 100 req/sec

Error Rate: < 1%

Memory Usage: < 100MB

📊 Monitoring
Health Check
GET /health


Response:

{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 3600,
  "memory": {
    "rss": 50000000,
    "heapTotal": 20000000,
    "heapUsed": 15000000
  },
  "version": "v18.17.0",
  "environment": "development"
}
Logging (Continued)

Error Logging: Logs all errors with stack traces

Performance Logging: Logs response time and memory usage

🚀 Deployment
Environment Variables
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb://localhost:27017/Todo
JWT_SECRET=your-production-secret

PM2 (Production)
npm install -g pm2
pm2 start app.js --name "todo-api"
pm2 startup
pm2 save

Docker
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./ 
RUN npm ci --only=production
COPY . . 
EXPOSE 3000 
CMD ["npm", "start"]

📈 Performance Metrics
Response Times

Average: 3.9ms

P95: 6ms

P99: 7.9ms

Throughput

Requests/sec: 103

Concurrent Users: 900

Error Rate: 0%

Memory Usage

RSS: ~50MB

Heap Used: ~15MB

Heap Total: ~20MB

🔧 Troubleshooting
Common Issues
MongoDB Connection Error
# Check MongoDB status
sudo systemctl status mongod

# Restart MongoDB service
sudo systemctl restart mongod

Port Already in Use
# Find the process using the port
netstat -ano | findstr :3000

# Kill the process
taskkill /F /PID <PID>

Memory Issues
# Check memory usage
node --inspect app.js

# Adjust heap size
node --max-old-space-size=4096 app.js

🤝 Contributing

Fork the project

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

👥 Authors

Arian Seyedi - Front-End Developer - https://github.com/ariansj01

🙏 Acknowledgments

Express.js team for the amazing framework

MongoDB team for the excellent database

All the open source contributors