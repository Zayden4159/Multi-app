const express = require("express");
const app = express();

// Simple API
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend API" });
});

app.listen(3000, () => {
  console.log("Backend API running on port 3000");
});
