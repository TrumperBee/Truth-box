// backend/routes/messageRoutes.js
import express from "express";
import Message from "../models/messageModel.js";

const router = express.Router();

// POST: Create a new anonymous message
router.post("/", async(req, res) => {
    try {
        const { content } = req.body;
        const newMessage = new Message({ content });
        await newMessage.save();
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ message: "Error creating message", error });
    }
});
// GET: Fetch all messages
router.get("/", async(req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages", error });
    }
});

export default router;