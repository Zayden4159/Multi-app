const express = require("express");
const router = express.Router();

// API เดียวใช้ทุกเว็บ
router.get("/users", (req, res) => {
  res.json({ message: "Users from shared API" });
});

module.exports = router;
