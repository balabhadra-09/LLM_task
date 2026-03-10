const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const lessonSchema = new Schema(
{
  title: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  mentorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Lesson", lessonSchema);