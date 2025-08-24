// routes/userRoutes.js
import express from "express";
import User from "../models/User.js";

const router = express.Router();

// Example: get logged-in user (replace with real auth)
router.get("/", async(req, res) => {
    try {
        // ⚡ For now, just return the first user in DB
        const user = await User.findOne();

        if (!user) {
            return res.status(404).json({ message: "No user found" });
        }

        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;