 


const lessonModel = require("../models/lessonModel");
const authModel = require("../models/userModel");

exports.createLesson = async (req, res) => {

  try {

    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({
        success:false,
        message:"Title required"
      });
    }

    // user find karo
    const user = await authModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success:false,
        message:"User not found"
      });
    }

    // role check
    if (user.role !== "mentor") {
      return res.status(403).json({
        success:false,
        message:"Only mentors can create lessons"
      });
    }

    const lesson = await lessonModel.create({
      title,
      description,
      mentorId: user._id
    });

    return res.status(201).json({
      success:true,
      message:"Lesson created",
      data: lesson
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }

};
