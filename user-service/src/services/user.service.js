const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");

class UserService {
    async getAllUsers() {
        return await User.find();
    }

    async getUserById(id) {
        const user = await User.findById(id);
        if (!user) throw new ApiError(404, "User not found");
        return user;
    }

    async updateUser(id, body) {
        const user = await User.findByIdAndUpdate(id, body, { new: true });
        if (!user) throw new ApiError(404, "User not found");
        return user;
    }

    async deleteUser(id) {
        const user = await User.findByIdAndDelete(id);
        if (!user) throw new ApiError(404, "User not found");
        return user;
    }
}

module.exports = new UserService();