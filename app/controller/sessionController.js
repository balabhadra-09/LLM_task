const sessionModel = require("../models/sessionModel");
const authModel = require("../models/userModel");

exports.createSession = async (req, res) => {

  try {

    const { lessonId, date, topic, summary } = req.body;

    if (!lessonId || !date) {
      return res.status(400).json({
        success:false,
        message:"lessonId and date required"
      });
    }

    // user find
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
        message:"Only mentors can create sessions"
      });
    }

    const session = await sessionModel.create({
      lessonId,
      date,
      topic,
      summary
    });

    return res.status(201).json({
      success:true,
      message:"Session created",
      data: session
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }

};

exports.getLessonSessions = async (req, res) => {

    try {
  
      const lessonId = req.params.id;
  
      const sessions = await sessionModel.find({
        lessonId
      });
  
      return res.status(200).json({
        success:true,
        message:"Sessions fetched",
        data:sessions
      });
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        success:false,
        message:"Internal server error"
      });
  
    }
  
  };