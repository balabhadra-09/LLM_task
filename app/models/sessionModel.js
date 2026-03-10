const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const sessionSchema = new Schema(
{
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lesson",
    required: true
  },

  date: {
    type: Date,
    required: true
  },

  topic: {
    type: String
  },

  summary: {
    type: String
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Session", sessionSchema);