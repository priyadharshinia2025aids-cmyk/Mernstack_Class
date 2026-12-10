
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true
    },

    phone: {
        type: String
    }

}, {
    timestamps: true
});

const Team = mongoose.model("Team", teamSchema);

module.exports = Team;
