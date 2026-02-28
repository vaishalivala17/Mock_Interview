const express = require('express');
const { login, registerManager,insertFirstAdmin } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { authorize } = require('../middleware/checkAuthority');

const router = express.Router();

router.post('/login', login);
router.post('/register-manager', authenticate, authorize(['admin']), registerManager);
router.post('/register-admin', authenticate, insertFirstAdmin );

module.exports = router;
