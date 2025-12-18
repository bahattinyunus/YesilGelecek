const mongoose = require('mongoose');
const assignmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    dueDate: Date,
    submissions: [{
        student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        content: String,
        status: { type: String, default: 'pending' },
        grade: Number
    }]
});
module.exports = mongoose.model('Assignment', assignmentSchema);
