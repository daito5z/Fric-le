const User = require("../models/user.model");
const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");

class AuthService {
    async registerUser(body) {
        const exists = await User.findOne({ email: body.email });
        if (exists) throw new ApiError(400, "User already exists");

        const user = await User.create(body);
        return user;
    }

    async loginUser(body) {
        const user = await User.findOne({ email: body.email }).select("+password");
        if (!user) throw new ApiError(400, "Invalid credentials");

        const match = await user.comparePassword(body.password);
        if (!match) throw new ApiError(400, "Invalid credentials");

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_ACCESS_SECRET,
            { expiresIn: process.env.ACCESS_EXPIRE }
        );

        return { user, token };
    }
}

module.exports = new AuthService();