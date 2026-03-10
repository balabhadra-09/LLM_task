const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema(
{
  email: {
    type: String,
    required: true,
    unique: true
  },

  full_name: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["parent", "mentor"],
    required: true
  },

  password: {
    type: String,
    required: true
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("User", userSchema);