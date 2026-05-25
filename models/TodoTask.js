const mongoose = require('mongoose');

const todoTaskSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        trim: true // Prevents saving empty tasks containing only spaces
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TodoUser', // Establishes a formal schema-level relationship
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('TodoTask', todoTaskSchema);