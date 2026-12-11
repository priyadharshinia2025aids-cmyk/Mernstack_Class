const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    // TASK BELONGS TO WHICH PROJECT
    project_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },

    // TASK ASSIGNED TO WHICH TEAM MEMBER
    assigned_to: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: false
    },

    completed: {
        type: Boolean,
        default: false
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    dueDate: {
        type: Date,
        required: true
    }

});

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
