const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

app.use(express.static("public"));

/* =========================
   MongoDB Connection
========================= */
mongoose.connect("mongodb://mongo:27017/mydatabase")
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.log("❌ MongoDB Error:", err));

/* =========================
   Model (Task)
========================= */
const taskSchema = new mongoose.Schema({
    title: String,
    done: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", taskSchema);

/* =========================
   Routes
========================= */

// Home
app.get("/", (req, res) => {
    res.send("🚀 Node.js Server is Running");
});

// Create Task
app.post("/tasks", async (req, res) => {
    const task = await Task.create({
        title: req.body.title
    });

    res.json(task);
});

// Get All Tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Update Task
app.put("/tasks/:id", async (req, res) => {
    const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(updatedTask);
});

// Delete Task
app.delete("/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);

    res.json({ message: "Task deleted successfully" });
});

/* =========================
   Start Server
========================= */
app.listen(3000, () => {
    console.log("Server started on port 3000");
});