const express = require('express');
const router = express.Router();
const { verifyToken, authorizeRoles } = require('../middlewares/auth');
const recordController = require('../controllers/recordController');
const dashboardController = require('../controllers/dashboardController');


router.get('/dashboard', verifyToken, dashboardController.getSummary);

router.get('/records', verifyToken, authorizeRoles('Analyst', 'Admin'), recordController.getAllRecords);

router.post('/records', verifyToken, authorizeRoles('Admin'), recordController.createRecord);

module.exports = router;