const Vehicle = require('../models/vehicle.model');
const AppError = require('../utils/AppError');

const createVehicle = async (req, res, next) => {
  try {
    const existingVehicle = await Vehicle.findOne({
      plate: req.body.plate,
    });

    if (existingVehicle) {
      return next(
        new AppError('This license plate is already registered.', 409),
      );
    }

    const vehicle = await Vehicle.create(req.body);

    return res.status(201).json({
      status: 'success',
      message: 'Vehicle registered successfully.',
      data: { vehicle },
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(
        new AppError('This license plate is already registered.', 409),
      );
    }

    return next(error);
  }
};

const getVehicleByPlate = async (req, res, next) => {
  try {
    const plate = req.params.plate.trim().toUpperCase();
    const normalizedPlate = plate.replace(/[\s-]/g, '');

    const possiblePlates = [
      plate,
      normalizedPlate,
      normalizedPlate.length > 3
        ? `${normalizedPlate.slice(0, 3)}-${normalizedPlate.slice(3)}`
        : normalizedPlate,
    ];

    const vehicle = await Vehicle.findOne({
      plate: { $in: [...new Set(possiblePlates)] },
    });

    if (!vehicle) {
      return next(new AppError('Vehicle not found.', 404));
    }

    return res.status(200).json({
      status: 'success',
      data: { vehicle },
    });
  } catch (error) {
    return next(error);
  }
};

const getAllVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find().sort({
      brand: 1,
      model: 1,
    });

    return res.status(200).json({
      status: 'success',
      results: vehicles.length,
      data: { vehicles },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createVehicle,
  getVehicleByPlate,
  getAllVehicles,
};
