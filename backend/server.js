const Contact = require("./contact");
const Project = require("./Project");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");

require("dotenv").config();

// Use Google DNS for MongoDB SRV lookup
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });

// Home route
app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

// ==============================
// CONTACT API
// ==============================

app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();

        console.log("Contact message saved!");

        res.json({
            success: true,
            message: "Message saved successfully!"
        });

    } catch (error) {
        console.error("Error saving contact:", error);

        res.status(500).json({
            success: false,
            message: "Failed to save message"
        });
    }
});

// ==============================
// PROJECT API
// ==============================

// Get all projects
app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            projects: projects
        });

    } catch (error) {
        console.error("Error fetching projects:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch projects"
        });
    }
});

// Add a new project
app.post("/api/projects", async (req, res) => {
    try {
        const { title, description, technologies, github, demo } = req.body;

        const newProject = new Project({
            title,
            description,
            technologies,
            github,
            demo
        });

        await newProject.save();

        console.log("Project saved!");

        res.json({
            success: true,
            message: "Project saved successfully!",
            project: newProject
        });

    } catch (error) {
        console.error("Error saving project:", error);

        res.status(500).json({
            success: false,
            message: "Failed to save project"
        });
    }
});

// ==============================
// START SERVER
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});