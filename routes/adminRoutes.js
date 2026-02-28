const express = require('express');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/checkAuthority');
const {registerManager} = require('../controllers/authController')
const { getManagers, updateManager, deleteManager} = require('../controllers/adminController');

const router = express.Router();

// Admin registers manager
router.post('/register-manager', authenticate, authorize(['admin']), registerManager);

// Get all managers (admin)
router.get('/managers', authenticate, authorize(['admin']), getManagers);

// Update manager (admin)
router.put('/managers/:id', authenticate, authorize(['admin']), updateManager);

// Delete manager (admin)
router.delete('/managers/:id', authenticate, authorize(['admin']), deleteManager);

module.exports = router;