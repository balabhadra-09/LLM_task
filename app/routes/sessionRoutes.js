const express = require("express");
const router = express.Router();

const sessionController = require("../controller/sessionController");
const  {verifyToken} = require("../middilewares/jwt")

router.post("/create_session", verifyToken, sessionController.createSession);

router.get("/lessons/:id/sessions", verifyToken, sessionController.getLessonSessions);

module.exports = router;