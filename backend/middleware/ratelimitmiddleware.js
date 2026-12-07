const ratelimit = require("express-rate-limit");

const limiter = ratelimit({
    windowMs: 1 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many requests. Try again later"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

module.exports = limiter;