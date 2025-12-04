const TaskModel = require("../models/TaskModel");

const createTask = async (req,res) => {
    const data = req.body;
    try {
        const model = new TaskModel(data);
        await model.save();
        res.status(201).json({
            message: "Task created successfully",
            success: true,
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to create task",
            success: flase
        })
    }
}

const fetchAllTask = async (req,res) => {
    try {
        const data =await TaskModel.find({});
        res.status(200).json({
            message: "All Tasks",
            success: true,
            data
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to get task",
            success: flase
        })
    }
}

const updateTaskById = async (req,res) => {
    try {
        const id = req.params.id;
        const body = req.body;
        const obj = {$set:{...body}}
        const data =await TaskModel.findByIdAndUpdate(id,obj);
        res.status(200).json({
            message: "Task Updated",
            success: true,
            data
        });
    } catch (err) {
        res.status(500).json({
            message: "Failed to Updated task",
            success: flase
        })
    }
}
const deleteTaskById = async (req, res) => {
  try {
    const id = req.params.id;
   
    await TaskModel.findByIdAndDelete(id);
    res.status(200).json({
      message: "Task Deleted",
      success: true
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to Delete task",
      success: flase,
    });
  }
};


module.exports = {
  createTask,
  fetchAllTask,
  updateTaskById,
  deleteTaskById
};