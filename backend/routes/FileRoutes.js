const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const File = require("../models/File");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../uploads"));
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = [".pdf", ".mp4"];
    const ext = path.extname(file.originalname).toLowerCase();

    if (allowedTypes.includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error("Only .pdf and .mp4 files are allowed"));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 20 * 1024 * 1024 }
});

router.post("/upload", authMiddleware, upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const newFile = await File.create({
            filename: req.file.filename,
            path: req.file.path,
            size: req.file.size,
            uploaded_by: req.user.id
        });

        res.status(201).json({
            message: "File uploaded successfully",
            file: newFile
        });
    } catch (error) {
        if (error.message.includes("Only .pdf and .mp4")) {
            return res.status(400).json({ message: error.message });
        }

        console.error("Upload error:", error);
        res.status(500).json({ message: "Server error during upload" });
    }
});

router.get("/public-files", authMiddleware, async (req, res) => {
    try {
        const files = await File.find()
            .populate("uploaded_by", "username email")
            .sort({ uploaded_at: -1, createdAt: -1 });

        res.json(files);
    } catch (error) {
        console.error("Error fetching public files:", error);
        res.status(500).json({ message: "Server error fetching public files" });
    }
});

router.get("/my-files", authMiddleware, async (req, res) => {
    try {
        const files = await File.find({ uploaded_by: req.user.id })
            .sort({ uploaded_at: -1, createdAt: -1 });

        res.json(files);
    } catch (error) {
        console.error("Error fetching my files:", error);
        res.status(500).json({ message: "Server error fetching my files" });
    }
});

router.delete("/files/:id", authMiddleware, async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ message: "File not found" });
        }

        if (file.uploaded_by.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized to delete this file" });
        }

        if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
        }

        await File.findByIdAndDelete(req.params.id);

        res.json({ message: "File deleted successfully" });
    } catch (error) {
        console.error("Error deleting file:", error);
        res.status(500).json({ message: "Server error deleting file" });
    }
});

module.exports = router;
