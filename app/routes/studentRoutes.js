const express = require("express");
const router = express.Router();

const studentController = require("../controller/studentController");
const  {verifyToken} = require("../middilewares/jwt")

router.post("/create_student", verifyToken, studentController.createStudent);

router.get("/get_students", verifyToken, studentController.getStudents);

module.exports = router;