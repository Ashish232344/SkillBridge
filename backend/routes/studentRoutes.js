const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET all students or search by teaching skill
router.get('/', async (req, res) => {
    try {
        const skill = req.query.skill;

        let filter = {};

        if (skill) {
            filter.skillsToTeach = {
                $regex: skill,
                $options: 'i'
            };
        }

        const students = await Student.find(filter)
            .select('-password');

        res.status(200).json(students);

    } catch (error) {
        console.error('Student fetch error:', error);
        res.status(500).json({
            message: 'Failed to fetch students'
        });
    }
});

module.exports = router;