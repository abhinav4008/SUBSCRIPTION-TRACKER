const jwt = require('jsonwebtoken');

const COOKIE_OPTIONS = {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: 24 * 60 * 60 * 1000,
};

const signToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET || 'dev_jwt_secret_change_me', {
        expiresIn: '1d',
    });
};

const setAuthCookie = (res, userId) => {
    const token = signToken(userId);
    res.cookie('token', token, COOKIE_OPTIONS);
};

const clearAuthCookie = (res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
    });
};

module.exports = {
    clearAuthCookie,
    setAuthCookie,
    signToken,
};
