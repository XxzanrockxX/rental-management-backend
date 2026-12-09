const Contract = require('../models/contract.model');
const Customer = require('../models/customer.model');
const Vehicle = require('../models/vehicle.model');
const AppError = require('../utils/AppError');

const createContract = async (req, res, next) => {
  try {
    const {
      nationalId,
      plate,
      departureDate,
      departureTime,
      arrivalDate,
      arrivalTime,
      departureKms,
      arrivalKms,
      kilometersTraveled,
      equipment,
      fuelLevel,
      damageMarkers,
      vehicleObservations,
      deliveredBy,
      destination,
      selectedLocation,
      locationDescription,
      travelRecommendation,
    } = req.body;

    // Buscar al cliente mediante su cédula
    const customer = await Customer.findOne({ nationalId });

    if (!customer) {
      return next(new AppError('Customer not found.', 404));
    }

    // Buscar el vehículo mediante su placa
    const vehicle = await Vehicle.findOne({
      plate: plate.toUpperCase(),
    });

    if (!vehicle) {
      return next(new AppError('Vehicle not found.', 404));
    }

    if (!vehicle.isActive) {
      return next(new AppError('This vehicle is not available for rental.', 409));
    }

    // Validar kilometraje
    if (
      arrivalKms !== undefined
      && arrivalKms !== null
      && Number(arrivalKms) < Number(departureKms)
    ) {
      return next(new AppError(
        'Arrival mileage cannot be lower than departure mileage.',
        400,
      ));
    }

    // Crear contrato con el trabajador autenticado
    const contract = await Contract.create({
      createdBy: req.user.id,

      customer: customer._id,
      customerSnapshot: {
        fullName: customer.fullName,
        nationalId: customer.nationalId,
        address: customer.address,
        email: customer.email,
        phone: customer.phone,
        workReference: customer.workReference,
        workReferencePhone: customer.workReferencePhone,
        personalReference: customer.personalReference,
        personalReferencePhone: customer.personalReferencePhone,
      },

      vehicle: vehicle._id,
      vehicleSnapshot: {
        brand: vehicle.brand,
        model: vehicle.model,
        year: vehicle.year,
        color: vehicle.color,
        plate: vehicle.plate,
        chassis: vehicle.chassis,
        engine: vehicle.engine,
      },

      departureDate,
      departureTime,
      arrivalDate,
      arrivalTime,
      departureKms,
      arrivalKms,
      kilometersTraveled,
      equipment,
      fuelLevel,
      damageMarkers,
      vehicleObservations,
      deliveredBy,
      destination,
      selectedLocation,
      locationDescription,
      travelRecommendation,
    });

    return res.status(201).json({
      status: 'success',
      message: 'Contract created successfully.',
      data: { contract },
    });
  } catch (error) {
    return next(error);
  }
};

const getMyContracts = async (req, res, next) => {
  try {
    const contracts = await Contract.find({
      createdBy: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 'success',
      results: contracts.length,
      data: { contracts },
    });
  } catch (error) {
    return next(error);
  }
};

const getContractById = async (req, res, next) => {
  try {
    const contract = await Contract.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!contract) {
      return next(new AppError('Contract not found.', 404));
    }

    return res.status(200).json({
      status: 'success',
      data: { contract },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createContract,
  getMyContracts,
  getContractById,
};
