const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

   msg: {
    type: String,
    required:true
  }
});

const chat = mongoose.model("text", studentSchema);

module.exports = chat;
