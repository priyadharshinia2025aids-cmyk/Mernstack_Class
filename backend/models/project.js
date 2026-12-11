const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    startDate: {
        type: Date,
        default: Date.now
    },

    dueDate: {
        type: Date,
        default: null
    },

    teamMembers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    }],

    createdAt: {
        type: Date,
        default: Date.now
    }

});

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
