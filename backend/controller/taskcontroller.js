const Task = require("../models/task");
const Project = require("../models/project");
const Team = require("../models/team");

// VALIDATE PROJECT AND TEAM MEMBER
const validateAssignment = async (projectId, memberId, userId) => {

    const project = await Project.findOne({
        _id: projectId,
        user_id: userId
    });

    if (!project) {
        return {
            valid: false,
            message: "Project not found"
        };
    }

    const member = await Team.findOne({
        _id: memberId,
        user_id: userId
    });

    if (!member) {
        return {
            valid: false,
            message: "Team member not found"
        };
    }

    const isAllocated = project.teamMembers.some(
        (id) => id.toString() === memberId.toString()
    );

    if (!isAllocated) {
        return {
            valid: false,
            message: "This team member is not allocated to this project"
        };
    }

    return {
        valid: true
    };
};


// ADD TASK
const addTask = async (req, res) => {
    try {

        const {
            title,
            description,
            dueDate,
            project_id,
            assigned_to
        } = req.body;

        if (!title || !project_id || !assigned_to || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Title, due date, project and assigned team member are required"
            });
        }

        // VALIDATE PROJECT AND MEMBER
        const validation = await validateAssignment(
            project_id,
            assigned_to,
            req.user.id
        );

        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                message: validation.message
            });
        }

        const task = await Task.create({
            user_id: req.user.id,
            title,
            description,
            dueDate,
            project_id,
            assigned_to
        });

        res.status(201).json({
            success: true,
            message: "Task added successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET TASKS
const getTasks = async (req, res) => {
    try {

        const tasks = await Task.find({
            user_id: req.user.id
        })
        .populate("project_id", "name status")
        .populate("assigned_to", "name email role");

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE TASK
const deleteTask = async (req, res) => {
    try {

        const { id } = req.body;

        const task = await Task.findOneAndDelete({
            _id: id,
            user_id: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// UPDATE TASK
const updateTask = async (req, res) => {
    try {

        const {
            id,
            title,
            description,
            completed,
            dueDate,
            project_id,
            assigned_to
        } = req.body;

        const existingTask = await Task.findOne({
            _id: id,
            user_id: req.user.id
        });

        if (!existingTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        // USE EXISTING VALUES IF NOT UPDATED
        const finalProjectId = project_id || existingTask.project_id;
        const finalMemberId = assigned_to || existingTask.assigned_to;

        // VALIDATE PROJECT AND MEMBER
        if (finalProjectId && finalMemberId) {

            const validation = await validateAssignment(
                finalProjectId,
                finalMemberId,
                req.user.id
            );

            if (!validation.valid) {
                return res.status(400).json({
                    success: false,
                    message: validation.message
                });
            }
        }

        const updateData = {};

        if (title !== undefined) {
            updateData.title = title;
        }

        if (description !== undefined) {
            updateData.description = description;
        }

        if (completed !== undefined) {
            updateData.completed = completed;
        }

        if (dueDate !== undefined) {
            updateData.dueDate = dueDate;
        }

        if (project_id !== undefined) {
            updateData.project_id = project_id;
        }

        if (assigned_to !== undefined) {
            updateData.assigned_to = assigned_to;
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                user_id: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        )
        .populate("project_id", "name status")
        .populate("assigned_to", "name email role");

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addTask,
    getTasks,
    deleteTask,
    updateTask
};
