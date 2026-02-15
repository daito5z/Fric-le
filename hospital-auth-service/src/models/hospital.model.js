// src/models/hospital.model.js

const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: String,

    // Progressive onboarding flag
    isProfileCompleted: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      default: "HOSPITAL_ADMIN",
    },

    status: {
      type: String,
      enum: ["PENDING", "ACTIVE"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.model("Hospital", hospitalSchema);
