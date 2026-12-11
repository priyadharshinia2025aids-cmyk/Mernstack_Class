const Project = require("../models/project");
const Team = require("../models/team");

// ADD PROJECT
const addProject = async (req, res) => {
    try {
        const {
            name,
            description,
            startDate,
            dueDate,
            teamMembers = []
        } = req.body;

        // Validate team members
        const members = await Team.find({
            _id: { $in: teamMembers },
            user_id: req.user.id
        });

        if (members.length !== new Set(teamMembers).size) {
            return res.status(400).json({
                success: false,
                message: "Invalid team members selected"
            });
        }

        const project = await Project.create({
            user_id: req.user.id,
            name,
            description,
            startDate,
            dueDate: dueDate || null,
            teamMembers
        });

        res.status(201).json({
            success: true,
            message: "Project added successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET PROJECTS
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            user_id: req.user.id
        }).populate("teamMembers", "name email role phone");

        res.status(200).json({
            success: true,
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE PROJECT
const deleteProject = async (req, res) => {
    try {
        const { id } = req.body;

        const project = await Project.findOneAndDelete({
            _id: id,
            user_id: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE PROJECT
const updateProject = async (req, res) => {
    try {
        const {
            id,
            name,
            description,
            status,
            startDate,
            dueDate,
            teamMembers
        } = req.body;

        const updateData = {
            name,
            description,
            status,
            startDate,
            dueDate: dueDate || null
        };

        // Update team allocation only if provided
        if (teamMembers !== undefined) {
            const members = await Team.find({
                _id: { $in: teamMembers },
                user_id: req.user.id
            });

            if (members.length !== new Set(teamMembers).size) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid team members selected"
                });
            }

            updateData.teamMembers = teamMembers;
        }

        const project = await Project.findOneAndUpdate(
            {
                _id: id,
                user_id: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate("teamMembers", "name email role phone");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addProject,
    getProjects,
    deleteProject,
    updateProject
};
