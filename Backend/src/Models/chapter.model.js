import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },

    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    image: {
      type: String // Cloudinary URL later
    },

    videoUrl: {
      type: String
    },

    order: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

// 🔐 Ensure unique chapter order per course
chapterSchema.index({ course: 1, order: 1 }, { unique: true });

export const Chapter = mongoose.model("Chapter", chapterSchema);
