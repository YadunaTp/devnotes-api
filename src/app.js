const express = require("express");
const cors = require("cors");

const notesRoutes = require("./routes/notes.routes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "devnotes-api" });
});

app.use("/api/notes", notesRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;