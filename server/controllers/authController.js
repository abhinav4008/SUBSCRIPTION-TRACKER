const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { clearAuthCookie, setAuthCookie } = require('../utils/generateToken');

const register = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Name, email, and password are required');
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        res.status(409);
        throw new Error('Email is already in use');
    }

    const user = await User.create({ name, email, password });

    setAuthCookie(res, user._id);

    res.status(201).json({
        message: 'Registered successfully',
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        },
    });
});

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error('Email and password are required');
    }

    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
        res.status(401);
        throw new Error('Invalid credentials');
    }

    setAuthCookie(res, user._id);

    res.json({
        message: 'Logged in successfully',
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        },
    });
});

const logout = asyncHandler(async (req, res) => {
    clearAuthCookie(res);
    res.json({ message: 'Logged out successfully' });
});

const getCurrentUser = asyncHandler(async (req, res) => {
    res.json({ user: req.user });
});

module.exports = {
    getCurrentUser,
    login,
    logout,
    register,
};
