const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("Authorization");
  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  // token might be "Bearer <token>"
  let decoded = token;
  if (token.startsWith("Bearer ")) {
    decoded = token.slice(7);
  }

  try {
    const verified = jwt.verify(decoded, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is not valid" });
  }
};