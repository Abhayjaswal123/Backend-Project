import express from "express";
import mongoose from "mongoose";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();
app.use(express.json());

// Connection to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentsDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/students", studentRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
