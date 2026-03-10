const bookingModel = require("../models/bookingModel");

exports.createBooking = async (req, res) => {

  try {

    const { studentId, lessonId } = req.body;

    if (!studentId || !lessonId) {
      return res.status(400).json({
        success:false,
        message:"studentId and lessonId required"
      });
    }

    const booking = await bookingModel.create({
      studentId,
      lessonId
    });

    return res.status(201).json({
      success:true,
      message:"Lesson booked",
      data: booking
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }

};