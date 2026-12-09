const complaintRepo = require('../repositories/complaint.repository');
    

const submitComplaint = async (complaintData) => {
  return await complaintRepo.createComplaint(complaintData);
};

const fetchComplaints = async () => {
  return await complaintRepo.getAllComplaints();
};

const changeComplaintStatus = async (id, status) => {
  return await complaintRepo.updateComplaintStatus(id, status);
};

module.exports = {
  submitComplaint,
  fetchComplaints,
  changeComplaintStatus,
};