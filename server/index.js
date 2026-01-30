const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Employee = require("./models/Employee");
require("dotenv").config();


const app = express();
app.use(express.json());
app.use(cors({
  origin: "https://saas-dashboard-92k7.vercel.app",
  credentials: true
}));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));


app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await Employee.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    await Employee.create({
      name,
      email,
      password,
      purchasedCourses: []
    });

    res.status(201).json({ message: "Registered successfully" });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
});



app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await Employee.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Success", email: user.email });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error during login" });
  }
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

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
