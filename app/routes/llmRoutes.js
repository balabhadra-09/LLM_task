const express = require("express");
const router = express.Router();

const llmController = require("../controller/llmController");


router.post("/summarize", llmController.summarize);

module.exports = router;