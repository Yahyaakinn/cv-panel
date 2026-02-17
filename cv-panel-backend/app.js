const express = require("express");
const cors = require("cors");

const routes = require("./routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

/* ======================
   GLOBAL MIDDLEWARES
====================== */
app.use(cors());
app.use(express.json());

/* ======================
   HEALTH CHECK
====================== */
app.get("/", (req, res) => {
  res.json({ status: "CV Panel Backend running" });
});

/* ======================
   API ROUTES
====================== */
app.use("/api", routes);

/* ======================
   ERROR HANDLER (EN SONA)
====================== */
app.use(errorMiddleware);

module.exports = app;