const Complaint = require('../../databases/models/complaint.model');

const createComplaint = async (data) => {
  return await Complaint.create(data);
};

const getAllComplaints = async () => {
  return await Complaint.find().sort({ createdAt: -1 });
};

module.exports = {
  createComplaint,
  getAllComplaints,
};