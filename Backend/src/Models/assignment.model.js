import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // mentor
      required: true
    }
  },
  { timestamps: true }
);

// prevent duplicate assignment
assignmentSchema.index({ course: 1, student: 1 }, { unique: true });

export const Assignment = mongoose.model("Assignment", assignmentSchema);
