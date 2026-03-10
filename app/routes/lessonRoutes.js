const express = require("express");
const router = express.Router();

const lessonController = require("../controller/lessonController");
const  {verifyToken} = require("../middilewares/jwt")

router.post("/create_lession", verifyToken, lessonController.createLesson);

module.exports = router;