const UserService = require("../services/user.service");
const ApiResponse = require("../utils/ApiResponse");
const catchAsync = require("../utils/catchAsync");

exports.getAll = catchAsync(async (req, res) => {
    const users = await UserService.getAllUsers();
    res.json(new ApiResponse(true, "Users fetched", users));
});

exports.getOne = catchAsync(async (req, res) => {
    const user = await UserService.getUserById(req.params.id);
    res.json(new ApiResponse(true, "User fetched", user));
});

exports.update = catchAsync(async (req, res) => {
    const user = await UserService.updateUser(req.params.id, req.body);
    res.json(new ApiResponse(true, "User updated", user));
});

exports.delete = catchAsync(async (req, res) => {
    await UserService.deleteUser(req.params.id);
    res.json(new ApiResponse(true, "User deleted", null));
});