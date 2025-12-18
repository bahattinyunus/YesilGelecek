const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String },
    avatar: String,
    isActive: { type: Boolean, default: true },
    joinedDate: Date,
    enrolledCourses: [{
        courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
        progress: Number
    }]
});
module.exports = mongoose.model('Student', studentSchema);
