const userService = require("../services/user.service");

exports.getProfile = async (req, res) => {
    const user = await userService.getProfile(req.user.id);
    res.json(user);
};

exports.updateProfile = async (req, res) => {
    const updatedUser = await userService.updateProfile(
        req.user.id,
        req.body
    );
    res.json(updatedUser);
};
