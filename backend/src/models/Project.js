import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 3000 },
  technologies: [{ type: String, trim: true }],
  projectImage: { type: String, trim: true, default: "" },
  projectLink: { type: String, trim: true, default: "" },
  githubLink: { type: String, trim: true, default: "" }
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
