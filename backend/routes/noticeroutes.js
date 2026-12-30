
const express = require("express");
const Notice = require("../models/notice");

const router = express.Router();

// GET: Fetch all notices
router.get("/", async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notices.length,
      notices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notices",
      error: error.message,
    });
  }
});

// POST: Create a new notice
router.post("/", async (req, res) => {
  try {
    const { title, category, description, attachment } = req.body;

    const newNotice = await Notice.create({
      title,
      category,
      description,
      attachment,
    });

    res.status(201).json({
      success: true,
      message: "Notice published successfully",
      notice: newNotice,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to publish notice",
      error: error.message,
    });
  }
});

module.exports = router;
