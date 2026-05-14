const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const generateTokens = require("../utils/generateTokens");

const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).send("Please provide the valid inputs");
    }
    const userExists = await userModel.findOne({ email });
    if (userExists) {
      return res.status(400).send("User already registered");
    }
    const user = await userModel.create({ name, email, password });
    res.status(201).send(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
    console.error(error);
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ error: "Please provide the name and password" });
    }
    const userExists = await userModel.findOne({ email });
    if (!userExists) {
      res
        .status(400)
        .json({ error: "User didn't existed, kindly register first" });
    }
    const passwordCompare = await bcrypt.compare(password, userExists.password);
    if (!passwordCompare) {
      res.status(400).json({ error: "Password is wrong" });
    }
    res.status(200).json({
      _id: userExists._id,
      name: userExists.name,
      email: userExists.email,
      token: generateTokens(userExists._id),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createUser, loginUser };
