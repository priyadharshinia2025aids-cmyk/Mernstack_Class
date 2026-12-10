
const Task = require("../models/task");

// ADD TASK
const addTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        const task = await Task.create({
            user_id: req.user.id,
            title,
            description,
            dueDate: dueDate || null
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
        });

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
        const { id, title, description, completed, dueDate } = req.body;

        const updateData = {
            title,
            description
        };

        if (completed !== undefined) {
            updateData.completed = completed;
        }

        if (dueDate !== undefined) {
            updateData.dueDate = dueDate || null;
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                user_id: req.user.id
            },
            updateData,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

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
