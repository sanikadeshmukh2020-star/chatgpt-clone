import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/Openai.js";

const router = express.Router();

// Create a sample thread to check MongoDB connectivity.
router.post("/test", async (req, res) => {
  try {
    const thread = await Thread.create({
      threadId: `test-${Date.now()}`,
      title: "Testing New Thread",
    });
    res.status(201).json(thread);
  } catch (error) {
    console.error("Test route error:", error);
    res.status(500).json({ error: "Failed to save in database" });
  }
});

// Get all chat threads.
router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 });
    res.json(threads);
  } catch (error) {
    console.error("Fetch threads error:", error);
    res.status(500).json({ error: "Failed to fetch threads" });
  }
});

// Get messages for one thread.
router.get("/thread/:threadId", async (req, res) => {
  try {
    const thread = await Thread.findOne({ threadId: req.params.threadId });
    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }
    res.json(thread.messages);
  } catch (error) {
    console.error("Fetch chat error:", error);
    res.status(500).json({ error: "Failed to fetch chat" });
  }
});

// Delete one thread.
router.delete("/thread/:threadId", async (req, res) => {
  try {
    const deletedThread = await Thread.findOneAndDelete({
      threadId: req.params.threadId,
    });
    if (!deletedThread) {
      return res.status(404).json({ error: "Thread not found" });
    }
    res.json({ success: "Thread deleted successfully" });
  } catch (error) {
    console.error("Delete thread error:", error);
    res.status(500).json({ error: "Failed to delete thread" });
  }
});

// Send a message and save the user/assistant messages.
router.post("/chat", async (req, res) => {
  const { threadId, message } = req.body;

  if (!threadId || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "threadId and message are required" });
  }

  try {
    let thread = await Thread.findOne({ threadId });

    if (!thread) {
      thread = new Thread({
        threadId,
        title: message.trim().slice(0, 60),
        messages: [],
      });
    }

    thread.messages.push({ role: "user", content: message.trim() });

    const assistantReply = await getOpenAIAPIResponse(message.trim());
    thread.messages.push({ role: "assistant", content: assistantReply });
    thread.updatedAt = new Date();

    await thread.save();
    res.json({ reply: assistantReply });
  } catch (error) {
    console.error("Chat route error:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});

export default router;
