import mongoose from "mongoose";
import { USER_ROLES } from "../constants.js";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: Object.values(USER_ROLES),
      default: USER_ROLES.STUDENT
    },

    isApproved: {
      type: Boolean,
      default: function () {
        return this.role !== USER_ROLES.MENTOR;
      }
    }
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
