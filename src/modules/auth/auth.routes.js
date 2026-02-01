const express = require("express");
const authRoutes = express.Router();

authRoutes.post("/register", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement POST /auth/register" }});
});

authRoutes.post("/login", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement POST /auth/login" }});
});

module.exports = { authRoutes };