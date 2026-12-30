
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Academics",
        "Placements",
        "Campus Life",
        "Technology",
        "General",
      ],
    },

    isAnonymous: {
      type: Boolean,
      default: false,
    },

    askedBy: {
      type: String,
      default: "Student",
    },

    aiAnswer: {
      type: String,
      default: "",
    },

    answeredBy: {
      type: String,
      default: "Gemini AI",
    },

    helpfulCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Question", questionSchema);
