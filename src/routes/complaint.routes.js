const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');
const { validateComplaint, validateStatusUpdate } = require('../validators/complaint.validator');

router.post('/createComplaint', validateComplaint, complaintController.createComplaint);
router.get('/getAllComplaints', complaintController.getComplaints);
router.patch('/updateStatus/:id', validateStatusUpdate, complaintController.updateStatus);
router.delete('/deleteComplaint/:id', complaintController.deleteComplaint);

module.exports = router;