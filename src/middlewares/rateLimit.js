const rateLimit = require("express-rate-limit");

// Production rate limiting
const limitation = rateLimit({
    windowMs : 15 * 60 * 1000, // 15 minutes
    max : 1000, // Increased for better performance
    message : {
        error: 'Too many requests, please try again later',
        retryAfter: '15 minutes'
    },
    standardHeaders: true,
    legacyHeaders: false,
})

// More lenient rate limiting for testing
const testLimitation = rateLimit({
    windowMs : 1 * 60 * 1000, // 1 minute
    max : 100, // 100 requests per minute
    message : {
        error: 'Too many requests, please try again later',
        retryAfter: '1 minute'
    }
})

// Very permissive for load testing
const loadTestLimitation = rateLimit({
    windowMs : 1 * 60 * 1000, // 1 minute
    max : 10000, // Very high limit for load testing
    message : {
        error: 'Rate limit exceeded during load testing'
    }
})

module.exports = {
    limitation,
    testLimitation,
    loadTestLimitation
}