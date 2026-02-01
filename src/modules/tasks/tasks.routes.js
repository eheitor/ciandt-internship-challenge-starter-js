const express = require("express");
const tasksRoutes = express.Router();

tasksRoutes.get("/", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement GET /tasks" }});
});

tasksRoutes.post("/", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement POST /tasks" }});
});

tasksRoutes.get("/:id", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement GET /tasks/:id" }});
});

tasksRoutes.patch("/:id", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement PATCH /tasks/:id" }});
});

tasksRoutes.delete("/:id", (req, res) => {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Implement DELETE /tasks/:id" }});
});

module.exports = { tasksRoutes };