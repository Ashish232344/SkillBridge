
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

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

// Get logged-in student's profile
router.get('/me', verifyToken, async (req, res) => {
    try {
        const student = await Student.findById(req.studentId)
            .select('-password');

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({
            message: 'Could not fetch profile'
        });
    }
});

// Update skills and bio
router.put('/me', verifyToken, async (req, res) => {
    try {
        const { skillsToTeach, skillsToLearn, bio } = req.body;

        const student = await Student.findByIdAndUpdate(
            req.studentId,
            {
                skillsToTeach,
                skillsToLearn,
                bio
            },
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.json({
            message: 'Profile updated successfully',
            student
        });
    } catch (error) {
        console.error('Profile update error:', error);
        res.status(500).json({
            message: 'Could not update profile'
        });
    }
});

module.exports = router;
