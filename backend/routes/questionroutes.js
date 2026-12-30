
const express = require("express");
const Question = require("../models/question");
const { generateAnswer } = require("../services/geminiservice");

const router = express.Router();

// GET: Fetch all student questions
router.get("/", async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (error) {
    console.error("Fetch questions error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch questions",
    });
  }
});

// POST: Submit a question and generate a Gemini answer
router.post("/", async (req, res) => {
  try {
    const { title, description, category, isAnonymous } = req.body;

    // Save the question first
    const newQuestion = await Question.create({
      title,
      description,
      category,
      isAnonymous,
    });

    // Generate the AI answer
    try {
      const answer = await generateAnswer(
        `${title}\n${description}`,
        category
      );

      newQuestion.aiAnswer =
        answer || "Sorry, I couldn't generate an answer.";

      newQuestion.answeredBy = "Gemini AI";

      await newQuestion.save();

      return res.status(201).json({
        success: true,
        message: "Question submitted and AI answer generated",
        question: newQuestion,
        aiAnswerStatus: "generated",
      });
    } catch (aiError) {
      console.error("Gemini error:", aiError);

      newQuestion.answeredBy = "Pending";
      await newQuestion.save();

      return res.status(201).json({
        success: true,
        message: "Question saved, but AI answer could not be generated",
        question: newQuestion,
        aiAnswerStatus: "pending",
        geminiError: aiError.message,
      });
    }
  } catch (error) {
    console.error("Question submission error:", error);

    res.status(400).json({
      success: false,
      message: "Failed to submit question",
      error: error.message,
    });
  }
});

module.exports = router;
