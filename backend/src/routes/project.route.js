import express from "express";
const router = express.Router();

// ??$$$ Project wizard routes
router.get("/", (req, res) => res.json({ message: "Project routes ready" }));

export default router;
