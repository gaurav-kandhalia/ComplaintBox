const complaintService = require('../services/complaint.service');

const createComplaint = async (req, res, next) => {
  try {
    const complaint = await complaintService.submitComplaint(req.body);
    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

const getComplaints = async (req, res, next) => {
  try {
    const complaints = await complaintService.fetchComplaints();
    res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
};