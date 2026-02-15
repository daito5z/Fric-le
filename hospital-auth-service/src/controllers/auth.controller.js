// src/controllers/auth.controller.js

const service =
  require("../services/auth.service");

const register = async (req, res) => {
  try {
    const hospital =
      await service.registerHospital(
        req.body
      );

    res.status(201).json({
      message:
        "Hospital registered successfully",
      hospital,
    });
  } catch (err) {
    res
      .status(400)
      .json({ error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const data =
      await service.loginHospital(
        req.body.email,
        req.body.password
      );

    res.json(data);
  } catch (err) {
    res
      .status(401)
      .json({ error: err.message });
  }
};

module.exports = { register, login };
