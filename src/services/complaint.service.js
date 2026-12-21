const complaintRepo = require('../repositories/complaint.repository');


const submitComplaint = async (complaintData) => {
  return await complaintRepo.createComplaint(complaintData);
};

const escapeRegex = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const fetchComplaints = async ({ status, floor, search } = {}) => {
  const query = {};

  // 1. Filter by status (handles 'solved' -> 'Resolved' as well as 'Pending')
  if (status && String(status).trim().toLowerCase() !== 'all') {
    const rawStatus = String(status).trim().toLowerCase();
    const mappedStatus = rawStatus === 'solved' ? 'Resolved' : rawStatus;
    query.status = new RegExp(`^${escapeRegex(mappedStatus)}$`, 'i');
  }

  // 2. Filter by floor
  if (floor && String(floor).trim() !== '' && String(floor).trim().toLowerCase() !== 'all') {
    const cleanFloor = String(floor).trim();
    query.floor = new RegExp(`^${escapeRegex(cleanFloor)}$`, 'i');
  }

  // 3. Search by class name or section
  if (search && String(search).trim() !== '') {
    const cleanSearch = String(search).trim();
    const searchRegex = new RegExp(escapeRegex(cleanSearch), 'i');

    query.$or = [
      { className: searchRegex },
      { section: searchRegex },
    ];
  }

  return await complaintRepo.getAllComplaints(query);
};

const changeComplaintStatus = async (id, status) => {
  return await complaintRepo.updateComplaintStatus(id, status);
};

const removeComplaint = async (id) => {
  return await complaintRepo.deleteComplaintById(id);
};

module.exports = {
  submitComplaint,
  fetchComplaints,
  changeComplaintStatus,
  removeComplaint,
};
    