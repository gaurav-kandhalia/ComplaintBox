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
    const { status, floor, search } = req.query;
    const complaints = await complaintService.fetchComplaints({
      status,
      floor,
      search,
    });

    res.status(200).json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedComplaint = await complaintService.changeComplaintStatus(id, status);

    if (!updatedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.',
      });
    }

    res.status(200).json({
      success: true,
      data: updatedComplaint,
    });
  } catch (error) {
    next(error);
  }
};

const deleteComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedComplaint = await complaintService.removeComplaint(id);

    if (!deletedComplaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully.',
      data: deletedComplaint,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
    updateStatus,
    deleteComplaint,
};