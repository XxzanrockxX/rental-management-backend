const express = require('express');
const vehicleController = require('../controllers/vehicle.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { vehicleSchema } = require('../utils/vehicle.validation');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  validate(vehicleSchema),
  vehicleController.createVehicle,
);

router.get(
  '/',
  vehicleController.getAllVehicles,
);

router.get(
  '/:plate',
  vehicleController.getVehicleByPlate,
);

module.exports = router;
