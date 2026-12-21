const Complaint = require('../../databases/models/complaint.model');

const createComplaint = async (data) => {
  return await Complaint.create(data);
};

const getAllComplaints = async (query = {}) => {
  return await Complaint.find(query).sort({ createdAt: -1 });
};

const updateComplaintStatus = async (id, status) => {
  return await Complaint.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
};

const deleteComplaintById = async (id) => {
  return await Complaint.findByIdAndDelete(id);
};

module.exports = {
  createComplaint,
  getAllComplaints,
    updateComplaintStatus,
    deleteComplaintById,
};




