
const Team = require("../models/team");

// ADD TEAM MEMBER
const addTeamMember = async (req, res) => {
    try {
        const { name, email, role, phone } = req.body;

        const member = await Team.create({
            user_id: req.user.id,
            name,
            email,
            role,
            phone
        });

        res.status(201).json({
            success: true,
            message: "Team member added successfully",
            data: member
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET TEAM MEMBERS
const getTeamMembers = async (req, res) => {
    try {
        const members = await Team.find({
            user_id: req.user.id
        });

        res.status(200).json({
            success: true,
            data: members
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE TEAM MEMBER
const deleteTeamMember = async (req, res) => {
    try {
        const { id } = req.body;

        const member = await Team.findOneAndDelete({
            _id: id,
            user_id: req.user.id
        });

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE TEAM MEMBER
const updateTeamMember = async (req, res) => {
    try {
        const { id, name, email, role, phone } = req.body;

        const member = await Team.findOneAndUpdate(
            {
                _id: id,
                user_id: req.user.id
            },
            {
                name,
                email,
                role,
                phone
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Team member not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team member updated successfully",
            data: member
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addTeamMember,
    getTeamMembers,
    deleteTeamMember,
    updateTeamMember
};
