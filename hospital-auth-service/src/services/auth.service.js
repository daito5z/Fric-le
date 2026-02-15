// src/services/auth.service.js

const repo =
  require("../repositories/hospital.repository");

const {
  hashPassword,
  comparePassword,
} = require("../utils/hash");

const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/jwt");

const registerHospital = async (data) => {
  const existing =
    await repo.findByEmail(data.email);

  if (existing)
    throw new Error(
      "Hospital already registered"
    );

  const hashed = await hashPassword(
    data.password
  );

  const hospital =
    await repo.createHospital({
      name: data.name,
      email: data.email,
      password: hashed,
      phone: data.phone,
    });

  return hospital;
};

const loginHospital = async (
  email,
  password
) => {
  const hospital =
    await repo.findByEmail(email);

  if (!hospital)
    throw new Error("Invalid credentials");

  const isMatch =
    await comparePassword(
      password,
      hospital.password
    );

  if (!isMatch)
    throw new Error("Invalid credentials");

  const payload = {
    id: hospital._id,
    role: hospital.role,
    onboarded:
      hospital.isProfileCompleted,
  };

  return {
    accessToken:
      generateAccessToken(payload),
    refreshToken:
      generateRefreshToken(payload),
    hospital: {
      id: hospital._id,
      name: hospital.name,
      email: hospital.email,
      isProfileCompleted:
        hospital.isProfileCompleted,
      status: hospital.status,
    },
  };
};

module.exports = {
  registerHospital,
  loginHospital,
};
