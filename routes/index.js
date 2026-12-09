const express = require('express');
const authRoutes = require('./auth.routes');
const customerRoutes = require('./customer.routes');
const vehicleRoutes = require('./vehicle.routes');
const contractRoutes = require('./contract.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/customers', customerRoutes);
router.use('/vehicles', vehicleRoutes);
router.use('/contracts', contractRoutes);

module.exports = router;
