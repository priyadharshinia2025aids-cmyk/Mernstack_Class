
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    addTeamMember,
    getTeamMembers,
    deleteTeamMember,
    updateTeamMember
} = require("../controller/teamcontroller");

// ADD TEAM MEMBER
router.post("/add", authmiddleware, addTeamMember);

// GET TEAM MEMBERS
router.get("/get", authmiddleware, getTeamMembers);

// DELETE TEAM MEMBER
router.delete("/delete", authmiddleware, deleteTeamMember);

// UPDATE TEAM MEMBER
router.patch("/update", authmiddleware, updateTeamMember);

module.exports = router;
