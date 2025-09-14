const express = require('express');
const cors = require('./src/middlewares/cors');
const rateLimit = require('./src/middlewares/rateLimit');
const connectDB = require('./src/repositories/config');
const router = require('./src/router');
const compressionMiddleware = require('./src/middlewares/compression');
const loggingMiddleware = require('./src/middlewares/logging');
const slowDownMiddleware = require('./src/middlewares/slowDown');
const securityMiddleware = require('./src/middlewares/security');
const { errorHandler, notFoundHandler } = require('./src/middlewares/errorHandler');
const healthCheck = require('./src/middlewares/healthCheck');
require('express-async-errors');
// Import event listeners to activate them
require('./src/utils/eventListeners');
const app = express()

// Middlewares
app.use(securityMiddleware) // Security headers
app.use(compressionMiddleware) // Compression
app.use(loggingMiddleware) // Request logging
app.use(express.json({ limit: '10mb' })) // JSON parsing
app.use(express.urlencoded({ extended: true, limit: '10mb' })) // Form data parsing
app.use(cors.corsOpt) // CORS
app.use(slowDownMiddleware) // Slow down suspicious requests
app.use(rateLimit.loadTestLimitation) // Rate limiting
// Remove problematic proxy middleware that causes infinite loops
// app.use('/Users' , createProxyMiddleware({
//     target : 'http://localhost:3000/api/users',
//     changeOrigin : true,
// }))

// app.use('/Todos' , createProxyMiddleware({
//     target : 'http://localhost:3000/api/todos',
//     changeOrigin : true,
// }))

// Health check endpoint
app.get('/health', healthCheck);

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received. Shutting down gracefully...');
    process.exit(0);
});

// API routes
app.use('/api', router);

// Error handling (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
const startServer = async () => {
    try {
        // Connect to MongoDB
        await connectDB();
        
        // Start server
        app.listen(3000, () => {
            console.log('🚀 Server is running on port 3000!')
            console.log('📊 Health check: http://localhost:3000/health')
            console.log('🔗 API endpoints: http://localhost:3000/api')
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();