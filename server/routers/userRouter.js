const express = require("express");
const router = express.Router();
const { createUser, loginUser } = require("../controller/userController");
const protect = require("../middleware/authMiddleware");

router.post("/register", createUser);
router.post("/login", loginUser);
router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});

module.exports = router;
