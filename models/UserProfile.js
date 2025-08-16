// models/UserProfile.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  link: String
});

const UserProfileSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  github: String,
  projects: [ProjectSchema],
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.models.UserProfile || mongoose.model("UserProfile", UserProfileSchema);
