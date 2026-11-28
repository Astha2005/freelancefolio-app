import { Router } from "express";
import auth from "../middleware/auth.js";
import Project from "../models/Project.js";

const router = Router();
router.use(auth);

router.post("/", async (req, res, next) => {
  try {
    const project = await Project.create({ ...req.body, userId: req.user.id });
    res.status(201).json(project);
  } catch (error) { next(error); }
});

router.get("/", async (req, res, next) => {
  try {
    const projects = await Project.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user.id });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    const project = await Project.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.status(204).end();
  } catch (error) { next(error); }
});

export default router;
