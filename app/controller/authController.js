const authModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.signup = async (req, res) => {
  try {

    const { email, full_name, password, role } = req.body;

    if (!email || !full_name || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields required",
      });
    }

    if (!["parent", "mentor"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Only parent and mentor can signup",
      });
    }

    const existingUser = await authModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await authModel.create({
      email,
      full_name,
      password: hashedPassword,
      role
    });

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      data: user,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }
};
exports.login = async (req, res) => {
  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      });
    }

    const user = await authModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "5h" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      data: user,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }
};
exports.me = async (req, res) => {
  try {
    const user_id = req.user_id

    const user = await authModel.findById(req.user.id).select("-password");

    return res.status(200).json({
      success: true,
      message: "User profile",
      data: user
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success:false,
      message:"Internal server error"
    });

  }
};