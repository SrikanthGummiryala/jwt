const mongoose = require("mongoose");

const RegisterEmployee = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    uinque: true,
  },
  password: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("RegisteredEmployees", RegisterEmployee)