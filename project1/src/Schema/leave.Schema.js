const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId,
     ref: "User"
     },
     startDate: Date,
     endDate: Date,
     reason: String,
     status: { 
     type: String,
     enum: ["pending", "approved", "rejected"],
      default: "pending" }
});

module.exports = mongoose.model("Leave", leaveSchema);