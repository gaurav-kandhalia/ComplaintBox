const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const complaintController = require('../controllers/complaint.controller');
const { validateStatusUpdate } = require('../validators/complaint.validator');

router.post('/login', adminController.login);
router.get('/getAllComplaints', complaintController.getComplaints);
router.patch('/updateStatus/:id', validateStatusUpdate, complaintController.updateStatus);

module.exports = router;