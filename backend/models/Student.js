
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        collegeName: {
            type: String,
            required: true
        },

        department: {
            type: String,
            required: true
        },

        password: {
            type: String,
            required: true
        },

        // Skills the student can teach
        skillsToTeach: {
            type: [String],
            default: []
        },

        // Skills the student wants to learn
        skillsToLearn: {
            type: [String],
            default: []
        },

        bio: {
            type: String,
            default: ''
        },

        profileImage: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Student', studentSchema);
