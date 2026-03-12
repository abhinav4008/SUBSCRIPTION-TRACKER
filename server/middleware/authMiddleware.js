const jwt = require('jsonwebtoken');

const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const authMiddleware = asyncHandler(async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        res.status(401);
        throw new Error('Not authenticated');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_jwt_secret_change_me');
    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
        res.status(401);
        throw new Error('User no longer exists');
    }

    req.user = user;
    next();
});

module.exports = authMiddleware;
