const User = require("../models/user.model");

const getProfile = async (userId) => {
    return await User.findById(userId).select("-password");
};

const updateProfile = async (userId, data) => {
    return await User.findByIdAndUpdate(
        userId,
        data,
        { new: true }
    ).select("-password");
};

module.exports = { getProfile, updateProfile };
