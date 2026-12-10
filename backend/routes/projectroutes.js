
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    addProject,
    getProjects,
    deleteProject,
    updateProject
} = require("../controller/projectcontroller");

// ADD PROJECT
router.post("/add", authmiddleware, addProject);

// GET PROJECTS
router.get("/get", authmiddleware, getProjects);

// DELETE PROJECT
router.delete("/delete", authmiddleware, deleteProject);

// UPDATE PROJECT
router.patch("/update", authmiddleware, updateProject);

module.exports = router;
