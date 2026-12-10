
const Project = require("../models/project");

// ADD PROJECT
const addProject = async (req, res) => {
    try {
        const { name, description, startDate, dueDate } = req.body;

        const project = await Project.create({
            user_id: req.user.id,
            name,
            description,
            startDate,
            dueDate: dueDate || null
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
        });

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
        const { id, name, description, status, startDate, dueDate } = req.body;

        const updateData = {
            name,
            description,
            status,
            startDate,
            dueDate: dueDate || null
        };

        const project = await Project.findOneAndUpdate(
            {
                _id: id,
                user_id: req.user.id
            },
            updateData,
            { new: true, runValidators: true }
        );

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
