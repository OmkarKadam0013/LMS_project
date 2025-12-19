import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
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

    issuedAt: {
      type: Date,
      default: Date.now
    },

    certificateUrl: {
      type: String // PDF URL (generated later)
    }
  },
  { timestamps: true }
);

certificateSchema.index(
  { student: 1, course: 1 },
  { unique: true }
);

export const Certificate = mongoose.model("Certificate", certificateSchema);
