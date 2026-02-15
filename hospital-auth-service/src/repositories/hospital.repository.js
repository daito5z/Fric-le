// src/repositories/hospital.repository.js

const Hospital =
  require("../models/hospital.model");

const createHospital = (data) =>
  Hospital.create(data);

const findByEmail = (email) =>
  Hospital.findOne({ email });

const findById = (id) =>
  Hospital.findById(id);

module.exports = {
  createHospital,
  findByEmail,
  findById,
};
