const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Employee = require("./models/Employee");
require("dotenv").config();


const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));


app.post("/register", async (req, res) => {
  await Employee.create(req.body);
  res.json({ message: "Registered" });
});


app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await Employee.findOne({ email, password });

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Success", email });
});


app.post("/buy-course", async (req, res) => {
  const { email, course } = req.body;

  const user = await Employee.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const exists = user.purchasedCourses.some(
    c => c.courseId === course.courseId
  );

  if (exists) {
    return res.json({ message: "Already purchased" });
  }

  user.purchasedCourses.push(course);
  await user.save();

  res.json({ message: "Course purchased successfully" });
});


app.get("/my-courses/:email", async (req, res) => {
  const user = await Employee.findOne({ email: req.params.email });
  res.json(user?.purchasedCourses || []);
});

app.listen(3001, () => console.log("Server running on 3001"));
