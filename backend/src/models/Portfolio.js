import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]+$/ },
  headline: { type: String, trim: true, maxlength: 160, default: "" },
  bio: { type: String, trim: true, maxlength: 2000, default: "" },
  profileImage: { type: String, trim: true, default: "" },
  skills: [{ type: String, trim: true }],
  education: [{ degree: String, institution: String, year: String }],
  experience: [{ role: String, company: String, period: String, description: String }],
  location: { type: String, trim: true, maxlength: 120, default: "" },
  contactInformation: {
    email: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" }
  },
  socialLinks: {
    website: { type: String, trim: true, default: "" },
    linkedin: { type: String, trim: true, default: "" },
    github: { type: String, trim: true, default: "" },
    twitter: { type: String, trim: true, default: "" }
  },
  template: {
    type: String,
    enum: [
      "editorial", "studio", "minimal",
      "minimal-developer", "creative-designer", "premium-dark", "elegant-professional",
      "modern-ux", "fullstack-developer", "freelancer-studio", "modern-glass",
      "photography", "student-fresher", "digital-marketing", "executive"
    ],
    default: "editorial"
  },
  theme: {
    accent: { type: String, default: "#ad654e" },
    background: { type: String, default: "#fbfcf8" }
  },
  published: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Portfolio", portfolioSchema);
