
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const Student = require('../models/Student');
const Request = require('../models/Request');

// Verify student login
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Please login first'
        });
    }

    try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.studentId = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

// 1. Send a skill exchange request
router.post('/', verifyToken, async (req, res) => {
    try {
        const { receiverId, skill, message } = req.body;

        if (!receiverId || !skill || !skill.trim()) {
            return res.status(400).json({
                message: 'Receiver and skill are required'
            });
        }

        if (receiverId === req.studentId) {
            return res.status(400).json({
                message: 'You cannot send a request to yourself'
            });
        }

        const receiver = await Student.findById(receiverId);
        const sender = await Student.findById(req.studentId);

        if (!receiver) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        // Check whether the receiver can teach this skill
        const canTeach = receiver.skillsToTeach.some(
            item => item.toLowerCase() === skill.trim().toLowerCase()
        );

        if (!canTeach) {
            return res.status(400).json({
                message: 'This student does not teach that skill'
            });
        }

        // Prevent duplicate pending requests for the same skill
        const existingRequest = await Request.findOne({
            sender: req.studentId,
            receiver: receiverId,
            skill: { $regex: `^${skill.trim()}$`, $options: 'i' },
            status: 'pending'
        });

        if (existingRequest) {
            return res.status(409).json({
                message: 'You already have a pending request for this skill'
            });
        }

        const newRequest = await Request.create({
    sender: req.studentId,
    senderName: sender.fullName,

    receiver: receiverId,
    receiverName: receiver.fullName,

    skill: skill.trim(),
    message: message || ''
});

        res.status(201).json({
            message: 'Skill exchange request sent successfully',
            request: newRequest
        });

    } catch (error) {
        console.error('Send request error:', error);
        res.status(500).json({
            message: 'Could not send request'
        });
    }
});

// 2. View requests received
router.get('/received', verifyToken, async (req, res) => {
    try {
        const requests = await Request.find({
            receiver: req.studentId
        })
        .populate('sender', 'fullName email collegeName department')
        .sort({ createdAt: -1 });

        res.json(requests);

    } catch (error) {
        console.error('Received requests error:', error);
        res.status(500).json({
            message: 'Could not fetch received requests'
        });
    }
});

// 3. View requests sent
router.get('/sent', verifyToken, async (req, res) => {
    try {
        const requests = await Request.find({
            sender: req.studentId
        })
        .populate('receiver', 'fullName email collegeName department')
        .sort({ createdAt: -1 });

        res.json(requests);

    } catch (error) {
        console.error('Sent requests error:', error);
        res.status(500).json({
            message: 'Could not fetch sent requests'
        });
    }
});

// 4. Accept or reject a received request
router.patch('/:id/respond', verifyToken, async (req, res) => {
    try {
        const { status } = req.body;

        if (!['accepted', 'rejected'].includes(status)) {
            return res.status(400).json({
                message: 'Status must be accepted or rejected'
            });
        }

        const request = await Request.findOne({
            _id: req.params.id,
            receiver: req.studentId,
            status: 'pending'
        });

        if (!request) {
            return res.status(404).json({
                message: 'Pending request not found'
            });
        }

        request.status = status;
        await request.save();

        res.json({
            message: `Request ${status} successfully`,
            request
        });

    } catch (error) {
        console.error('Respond request error:', error);
        res.status(500).json({
            message: 'Could not update request'
        });
    }
});

module.exports = router;
