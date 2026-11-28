import { Router } from "express";
import bcrypt from "bcryptjs";
import auth from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router();
router.use(auth);

router.put("/password", async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return res.status(400).json({ message: "Current and new passwords are required" });
    if (newPassword.length < 8) return res.status(400).json({ message: "New password must be at least 8 characters" });
    const user = await User.findById(req.user.id).select("+passwordHash");
    if (!user || !(await bcrypt.compare(currentPassword, user.passwordHash))) return res.status(401).json({ message: "Current password is incorrect" });
    user.passwordHash = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: "Password updated" });
  } catch (error) { next(error); }
});

router.delete("/", async (req, res, next) => {
  try {
    const { password } = req.body;
    const user = await User.findById(req.user.id).select("+passwordHash");
    if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) return res.status(401).json({ message: "Password is required to delete the account" });
    await Promise.all([
      user.deleteOne(),
      import("../models/Portfolio.js").then(({ default: Portfolio }) => Portfolio.deleteOne({ userId: req.user.id })),
      import("../models/Project.js").then(({ default: Project }) => Project.deleteMany({ userId: req.user.id }))
    ]);
    res.status(204).end();
  } catch (error) { next(error); }
});

export default router;
