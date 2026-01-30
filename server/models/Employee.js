const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  purchasedCourses: [
    {
      courseId: Number,
      title: String,
      price: Number,
      purchasedAt: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model("Employee", EmployeeSchema);
