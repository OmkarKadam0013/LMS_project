import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },

    chapter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chapter",
      required: true
    },

    completed: {
      type: Boolean,
      default: false
    },

    completedAt: {
      type: Date
    }
  },
  { timestamps: true }
);

// One progress record per chapter per student
progressSchema.index(
  { student: 1, chapter: 1 },
  { unique: true }
);

export const Progress = mongoose.model("Progress", progressSchema);
