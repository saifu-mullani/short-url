const express = require("express");
const router = express.Router();
const urlController = require("../src/url/urlController")

router.use("/url",urlController)

module.exports = router