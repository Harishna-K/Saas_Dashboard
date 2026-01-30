const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  purchasedCourses: [
    {
      courseId: Number,
      title: String,
      price: mongoose.Schema.Types.Mixed
    }
  ]
});

module.exports = mongoose.model("Employee", EmployeeSchema);
