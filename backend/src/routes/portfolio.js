import { Router } from "express";
import auth from "../middleware/auth.js";
import Portfolio from "../models/Portfolio.js";
import Project from "../models/Project.js";
import User from "../models/User.js";

const router = Router();

router.get("/me", auth, async (req, res, next) => {
  try {
    const [portfolio, projects] = await Promise.all([
      Portfolio.findOne({ userId: req.user.id }),
      Project.find({ userId: req.user.id }).sort({ createdAt: -1 })
    ]);
    res.json({ portfolio, projects });
  } catch (error) { next(error); }
});

router.put("/me", auth, async (req, res, next) => {
  try {
    const allowed = ["published", "template", "theme"];
    const updates = Object.fromEntries(allowed.filter((key) => req.body[key] !== undefined).map((key) => [key, req.body[key]]));
    const portfolio = await Portfolio.findOneAndUpdate({ userId: req.user.id }, { $set: updates }, { new: true, runValidators: true });
    if (!portfolio) return res.status(404).json({ message: "Portfolio not found" });
    res.json(portfolio);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "That portfolio username is already in use" });
    next(error);
  }
});

router.get("/:username", async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ username: req.params.username.toLowerCase(), published: true });
    if (!portfolio) return res.status(404).json({ message: "Published portfolio not found" });
    const [projects, user] = await Promise.all([
      Project.find({ userId: portfolio.userId }).sort({ createdAt: -1 }),
      User.findById(portfolio.userId)
    ]);
    res.json({ portfolio: { ...portfolio.toObject(), name: user?.name || "" }, projects });
  } catch (error) { next(error); }
});

export default router;
