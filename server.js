const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// server port
const HTTP_PORT = 3333;

app.listen(HTTP_PORT, () => {
  console.log("Server running on port: " + HTTP_PORT);
});

// test endpoint
app.get("/", (req, res) => {
  res.json({ status: "Alive" });
});

// endpoints go here

// default for any other request
app.use((req, res) => {
  res.status(404).json({ error_message: "page not found" });
});
