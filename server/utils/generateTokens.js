const jwt = require("jsonwebtoken");
const jwt_key = process.env.JWT_KEY;

const generateTokens = (id) => {
  return jwt.sign({ id }, jwt_key, { expiresIn: "10d" });
};

module.exports = generateTokens;
