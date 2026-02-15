const authService = require("../services/auth.service");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        const user = await authService.register(req.body);
        res.status(201).json({ message: "Registered", user });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const tokens = await authService.login(req.body);
        res.json(tokens);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        const newToken = await authService.refreshAccessToken(refreshToken);
        res.json(newToken);
    } catch (err) {
        res.status(403).json({ message: err.message });
    }
};

exports.logout = async (req, res) => {
    try {
        const decoded = jwt.verify(
            req.body.refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        await authService.logout(decoded.id);
        res.json({ message: "Logged out successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
