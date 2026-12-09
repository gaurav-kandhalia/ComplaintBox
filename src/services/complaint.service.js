const complaintRepo = require('../repositories/complaint.repository');

const submitComplaint = async (complaintData) => {
  return await complaintRepo.createComplaint(complaintData);
};

const fetchComplaints = async () => {
  return await complaintRepo.getAllComplaints();
};

module.exports = {
  submitComplaint,
  fetchComplaints,
};