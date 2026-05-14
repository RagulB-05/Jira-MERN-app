const taskModel = require("../models/taskModel");

const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }
    const task = await taskModel.create({ user: req.user._id, title });
    if (!task) {
      return res.status(400).json({ error: "Task creation is failed" });
    }
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTask = async (req, res) => {
  const keyword = req.query.keyword
    ? {
        title: {
          $regex: req.query.keyword,
          $options: "i",
        },
      }
    : {};

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const count = await taskModel.countDocuments({
    user: req.user._id,
    ...keyword,
  });
  try {
    const tasks = await taskModel
      .find({ user: req.user._id, ...keyword })
      .limit(limit)
      .skip(limit * (page - 1));
    res.status(200).json({ tasks, page, totalPages: Math.ceil(count / limit) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      return res.status(400).json({ error: "Task not found" });
    }
    if (task && task.user.toString() === req.user._id.toString()) {
      task.title = req.body.title || task.title;
      task.status = req.body.status || task.status;
    }
    const updatedTask = await task.save();
    res.status(201).json({ message: "Tasks updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      return res.status(400).json({ error: "Task not found" });
    }
    if (task && task.user.toString() === req.user._id.toString()) {
      await task.deleteOne();
      res.status(204).json({ message: "Task deleted successfully" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createTask, getTask, updateTask, deleteTask };
