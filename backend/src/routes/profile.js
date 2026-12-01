import { Router } from "express";
import auth from "../middleware/auth.js";
import User from "../models/User.js";
import Portfolio from "../models/Portfolio.js";

const router = Router();
router.use(auth);

function defaultUsername(user) {
  const base = user.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "portfolio";
  return `${base}-${user._id.toString().slice(-6)}`;
}

router.get("/", async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: user._id },
      { $setOnInsert: { username: defaultUsername(user) } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    if (!portfolio.username) {
      portfolio.username = defaultUsername(user);
      await portfolio.save();
    }
    res.json({ name: user.name, email: user.email, ...(portfolio?.toObject() || {}) });
  } catch (error) { next(error); }
});

router.put("/", async (req, res, next) => {
  try {
    const allowed = ["username", "headline", "bio", "profileImage", "skills", "education", "experience", "location", "contactInformation", "socialLinks", "template", "theme"];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (req.body.name) {
      user.name = req.body.name.trim();
      await user.save();
    }
    if (typeof updates.username !== "string" || !updates.username.trim()) {
      const portfolio = await Portfolio.findOne({ userId: user._id }).select("username");
      updates.username = portfolio?.username || defaultUsername(user);
    } else {
      updates.username = updates.username.trim();
    }
    const portfolio = await Portfolio.findOneAndUpdate({ userId: req.user.id }, updates, { new: true, runValidators: true, upsert: true, setDefaultsOnInsert: true });
    res.json(portfolio);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "That portfolio username is already in use" });
    next(error);
  }
});

export default router;
