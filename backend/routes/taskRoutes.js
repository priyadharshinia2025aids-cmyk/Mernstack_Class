const express = require("express");
const router = express.Router();

const { addTask, getTasks, deleteTask, updateTask } = require("../controller/taskcontroller");
const authmiddleware = require("../middleware/authmiddleware");

router.post("/add", authmiddleware, addTask);
router.get("/get", authmiddleware, getTasks);
router.delete("/delete", authmiddleware, deleteTask);
router.patch("/update", authmiddleware, updateTask);

module.exports = router;
