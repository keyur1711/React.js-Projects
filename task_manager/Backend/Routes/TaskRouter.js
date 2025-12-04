const { createTask, fetchAllTask, updateTaskById, deleteTaskById } = require("../controllers/TaskController");

const router = require("express").Router();

//To get all the task
router.get("/", fetchAllTask);

//To Create a task
router.post("/", createTask);

//To Update a task
router.put("/:id", updateTaskById);

//To Delete a task
router.delete("/:id", deleteTaskById);

module.exports = router;
