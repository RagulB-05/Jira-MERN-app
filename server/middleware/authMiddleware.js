const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

const protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decode = await jwt.verify(token, process.env.JWT_KEY);
      req.user = await userModel.findById(decode.id).select("-password");
      next();
    } catch (error) {
      res.status(401).json({ error: "Not Authorized" });
    }
  }
  if (!token) {
    res.status(401).json({ error: "No token" });
  }
};

module.exports = protect;
