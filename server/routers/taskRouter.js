const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const cache = require("../middleware/cacheMiddleware");
const {
  createTask,
  getTask,
  deleteTask,
  updateTask,
} = require("../controller/taskController");

router.route("/").post(protect, createTask).get(protect, cache, getTask);
router.route("/:id").patch(protect, updateTask).delete(protect, deleteTask);

module.exports = router;
