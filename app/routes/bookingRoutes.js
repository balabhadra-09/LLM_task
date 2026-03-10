const express = require("express");
const router = express.Router();

const bookingController = require("../controller/bookingController");
const  {verifyToken} = require("../middilewares/jwt")

router.post("/create_booking", verifyToken, bookingController.createBooking);

module.exports = router;