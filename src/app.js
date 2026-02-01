const express = require("express");
const morgan = require("morgan");
const { router } = require("./routes");
const { notFound } = require("./middlewares/notFound");
const { errorHandler } = require("./middlewares/errorHandler");

function createApp() {
  const app = express();
  app.use(express.json());
  app.use(morgan("tiny"));

  app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use(router);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}

module.exports = { createApp };