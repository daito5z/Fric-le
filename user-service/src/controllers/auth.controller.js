const AuthService = require("../services/auth.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.register = catchAsync(async (req, res) => {
    const user = await AuthService.registerUser(req.body);
    res.status(201).json(new ApiResponse(true, "User registered successfully", user));
});

exports.login = catchAsync(async (req, res) => {
    const data = await AuthService.loginUser(req.body);
    res.status(200).json(new ApiResponse(true, "Login successful", data));
});