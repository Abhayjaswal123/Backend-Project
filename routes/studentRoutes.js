import express from "express";
import Student from "../models/student.js";

const router = express.Router();

// Create
router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.status(201).json(student);
});

// Read all
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Read by ID
router.get("/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

// Update
router.put("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(student);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
});

// 📌 New Feature: Get by Age Range
router.get("/age/range", async (req, res) => {
  const { min, max } = req.query;
  const students = await Student.find({ age: { $gte: min, $lte: max } });
  res.json(students);
});

export default router;
