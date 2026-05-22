const Leave = require("../models/Leave");
const User = require("../models/User");

exports.applyLeave = async (req, res) => {
  const { startDate, endDate, reason } = req.body;

  if (new Date(startDate) > new Date(endDate)) {
    return res.status(400).json({ msg: "Invalid dates" });
  }

  const leave = await Leave.create({
    userId: req.user.id,
    startDate,
    endDate,
    reason
  });

  res.status(201).json(leave);
};

exports.getLeaves = async (req, res) => {
  const leaves = await Leave.find({ userId: req.user.id });
  res.json(leaves);
};

exports.updateLeaveStatus = async (req, res) => {
  if (req.user.role !== "manager") {
    return res.status(403).json({ msg: "Only manager allowed" });
  }

  const leave = await Leave.findById(req.params.id);
  if (!leave) return res.status(404).json({ msg: "Not found" });

  leave.status = req.body.status;
  await leave.save();

  res.json(leave);
};