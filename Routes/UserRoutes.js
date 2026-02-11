const express = require('express');
const router = express.Router();
const User = require('../Models/Users');
const PrivateMessage = require('../Models/PrivateMessage');
const GroupMessage = require('../Models/GroupMessage');

router.post('/signup', async (req, res) => {
    const { username, firstname, lastname, password } = req.body;
    try {
        const newUser = new User({ username, firstname, lastname, password });
        await newUser.save();
         res.cookie("token", username, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
         res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating user' });
    }
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {   
        const user = await User.findOne({ username, password });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.cookie("token", user.username, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
        res.status(200).json({ message: 'Login successful' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error logging in' });
    }
});

router.get('/findUser', async (req, res) => {
    const { username } = req.query;
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ username: user.username });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error finding user' });
    }
});

router.get('/prevMessagesPrivate', async (req, res) => {
    const { userA, userB } = req.query;
    try {
        const messages = await PrivateMessage.find({
            $or: [
                { from_user: userA, to_user: userB },
                { from_user: userB, to_user: userA }
            ]
        })
        .sort({ dateSent: 1 })
        .select('message from_user -_id'); 

        res.status(200).json(messages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error retrieving messages' });
    }
});

router.get('/prevMessagesGroup', async (req, res) => {
    const { roomId } = req.query;
    if (!roomId) return res.status(400).json({ message: 'roomId is required' });

    try {
        const messages = await GroupMessage.find({ room: roomId }).sort({ dateSent: 1 });
        res.json(messages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error retrieving messages' });
    }
});


router.get('/findRoom', async (req, res) => {
    const { room } = req.query;
    try {
        const messages = await GroupMessage.find({ room }).sort({ dateSent: 1 }).select('message from_user -_id');
        res.status(200).json(messages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error retrieving room messages' });
    }
});  


module.exports = router;