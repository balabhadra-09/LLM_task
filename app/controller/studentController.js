const studentModel = require("../models/studentModel");

exports.createStudent = async (req, res) => {
  try {

    const { name, age } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Student name required"
      });
    }

    const student = await studentModel.create({
      name,
      age,
      parentId: req.user.id
    });

    return res.status(201).json({
      success: true,
      message: "Student created",
      data: student
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }
};

exports.getStudents = async (req, res) => {
    try {
  
      const students = await studentModel.find({
        parentId: req.user.id
      });
  
      return res.status(200).json({
        success: true,
        message: "Students fetched",
        data: students
      });
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        success:false,
        message:"Internal server error"
      });
  
    }
  };