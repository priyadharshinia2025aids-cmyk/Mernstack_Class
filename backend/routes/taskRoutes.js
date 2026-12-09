const express = require("express");
const router = express.Router();

const {addTask,getTasks,updateTask,deleteTask} = require("../controller/taskcontroller");

router.post("/add", addTask);
router.get("/get", getTasks);
router.patch("/update", updateTask);
router.delete("/delete", deleteTask);

module.exports = router;