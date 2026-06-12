// routes/authRoutes.js
import express from 'express';
import User from '../models/user.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { username, password, name, phone } = req.body;
        const existing = await User.findOne({ username });
        if (existing) return res.status(400).json({ message: "Username already exists" });
        const user = new User({ username, password, name, phone, role: 'user' });
        await user.save();
        res.status(201).json({ user: { username, name, phone, role: 'user' } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username, password });
        if (!user) return res.status(401).json({ message: "தவறான username அல்லது password!" });
        res.json({ user: { username: user.username, name: user.name, phone: user.phone, role: user.role } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;