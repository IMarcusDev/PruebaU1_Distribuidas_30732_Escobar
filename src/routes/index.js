const express = require("express");
const router = express.Router();
const path = require("path");
const isLoggedIn = require("../middleware/isLoggedIn");

const views = path.join(__dirname, "../views");

router.get("/", isLoggedIn, (_req, res) => {
  res.sendFile(views + "/dashboard.html");
});

router.get("/register", (_req, res) => {
  res.sendFile(views + "/index.html");
});

module.exports = router;
