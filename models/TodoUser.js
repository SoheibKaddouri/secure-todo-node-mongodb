const mongoose = require('mongoose');

const todoUserSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    },
    surname: {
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
        // For production systems, I could add a regex match here to validate email formats
    },
    password: {
        type: String,
        required: true
    },
    regdate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('TodoUser', todoUserSchema);