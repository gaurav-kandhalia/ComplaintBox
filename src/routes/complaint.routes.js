const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');
const { validateComplaint } = require('../validators/complaint.validator');

router.post('/createComplaint', validateComplaint, complaintController.createComplaint);
router.get('/getAllComplaints', complaintController.getComplaints);

module.exports = router;