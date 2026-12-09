module.exports = function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  // In real app: verify JWT
  req.user = { id: 1, role: "user" };
  next();
};
