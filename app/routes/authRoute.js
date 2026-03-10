const express = require("express");
const router = express.Router();

const authController = require("../controller/authController");
const  {verifyToken} = require("../middilewares/jwt")

router.post("/auth/signup", authController.signup);

router.post("/auth/login", authController.login);

router.get("/auth/me", verifyToken, authController.me);

module.exports = router;