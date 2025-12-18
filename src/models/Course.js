const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    price: { type: Number },
    enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    lessons: [{ title: String, content: String }]
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
