const express = require("express");
const { recommendProperties } = require("../controllers/aiController");

const router = express.Router();

router.post("/recommend", recommendProperties);

module.exports = router;
