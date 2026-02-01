const express = require("express");
const { authRoutes } = require("../modules/auth/auth.routes");
const { tasksRoutes } = require("../modules/tasks/tasks.routes");

const router = express.Router();
router.use("/auth", authRoutes);
router.use("/tasks", tasksRoutes);

module.exports = { router };