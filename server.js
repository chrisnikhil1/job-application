const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const port = 5000;

// Middleware
app.use(cors()); // Allow all origins
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // Serve HTML, CSS, JS

// MongoDB connection (corrected for Mongoose 7+)
mongoose.connect("mongodb://127.0.0.1:27017/jobApplicationDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Mongoose schema
const applicantSchema = new mongoose.Schema({
  name: String,
  firstName: String,
  lastName: String,
  gender: String,
  mobileNumber: String,
  address: String,
  fathersName: String,
  email: String,
  tenthMarks: Number,
  interMarks: Number,
  btechGrade: String,
  btechYear: Number,
  country: String,
  language: String,
  codingLanguage: String,
  declarationAccepted: Boolean
});

// Model
const Applicant = mongoose.model("Applicant", applicantSchema);

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// POST endpoint to receive form data
app.post("/submit-form", async (req, res) => {
  console.log("Received form data:", req.body);

  try {
    const newApplicant = new Applicant(req.body);
    await newApplicant.save();
    res.status(200).json({ message: "Form data saved successfully!" });
  } catch (err) {
    console.error("Error saving form data:", err);
    res.status(500).json({ message: "Error saving form data." });
  }
});

// GET endpoint to retrieve all applicants
app.get("/applicants", async (req, res) => {
  try {
    const applicants = await Applicant.find();
    res.status(200).json(applicants);
  } catch (err) {
    console.error("Error retrieving data:", err);
    res.status(500).json({ message: "Error retrieving data." });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
