import { Router } from "express";
import auth from "../middleware/auth.js";
import User from "../models/User.js";
import Portfolio from "../models/Portfolio.js";

const router = Router();
router.use(auth);

router.get("/", async (req, res, next) => {
  try {
    const [user, portfolio] = await Promise.all([User.findById(req.user.id), Portfolio.findOne({ userId: req.user.id })]);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ name: user.name, email: user.email, ...(portfolio?.toObject() || {}) });
  } catch (error) { next(error); }
});

router.put("/", async (req, res, next) => {
  try {
    const allowed = ["username", "headline", "bio", "profileImage", "skills", "education", "experience", "location", "contactInformation", "socialLinks", "template", "theme"];
    const updates = {};
    for (const key of allowed) if (req.body[key] !== undefined) updates[key] = req.body[key];
    if (req.body.name) await User.findByIdAndUpdate(req.user.id, { name: req.body.name.trim() }, { runValidators: true });
    const portfolio = await Portfolio.findOneAndUpdate({ userId: req.user.id }, updates, { new: true, runValidators: true, upsert: true, setDefaultsOnInsert: true });
    res.json(portfolio);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "That portfolio username is already in use" });
    next(error);
  }
});

export default router;
