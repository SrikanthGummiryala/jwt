const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    let token = req.header("x-token");
    if (!token) {
      return res.status(400).json({ error: "token not found" });
    }
    let decode = jwt.verify(token, "jwtSecret");
    req.employee = decode.employee;
    next();
  } catch (error) {
    console.log(error);
    return res.status(400).json({ error: "Invalid token" });
  }
};
