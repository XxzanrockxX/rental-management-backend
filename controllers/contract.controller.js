const Contract = require('../models/contract.model');
const Customer = require('../models/customer.model');
const Vehicle = require('../models/vehicle.model');
const AppError = require('../utils/AppError');

// Crear un contrato nuevo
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

    const customer = await Customer.findOne({ nationalId });

    if (!customer) {
      return next(new AppError('Customer not found.', 404));
    }

    const vehicle = await Vehicle.findOne({
      plate: plate.toUpperCase(),
    });

    if (!vehicle) {
      return next(new AppError('Vehicle not found.', 404));
    }

    if (!vehicle.isActive) {
      return next(new AppError('This vehicle is not available for rental.', 409));
    }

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

// Actualizar un contrato existente
const updateContract = async (req, res, next) => {
  try {
    const {
      nationalId,
      fullName,
      address,
      email,
      phone,
      workReference,
      workReferencePhone,
      personalReference,
      personalReferencePhone,
      plate,
      brand,
      model,
      year,
      color,
      chassis,
      engine,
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

    // Buscar el contrato y comprobar que pertenece al trabajador.
    const contract = await Contract.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!contract) {
      return next(new AppError('Contract not found.', 404));
    }

    // Comprobar que el cliente exista.
    const customer = await Customer.findOne({ nationalId });

    if (!customer) {
      return next(new AppError('Customer not found.', 404));
    }

    // Comprobar que el vehículo exista.
    const vehicle = await Vehicle.findOne({
      plate: plate.toUpperCase(),
    });

    if (!vehicle) {
      return next(new AppError('Vehicle not found.', 404));
    }

    // Actualizar la referencia y los datos históricos del cliente.
    contract.customer = customer._id;

    contract.customerSnapshot = {
      fullName,
      nationalId,
      address,
      email,
      phone,
      workReference,
      workReferencePhone,
      personalReference,
      personalReferencePhone,
    };

    // Actualizar la referencia y los datos históricos del vehículo.
    contract.vehicle = vehicle._id;

    contract.vehicleSnapshot = {
      brand,
      model,
      year,
      color,
      plate: plate.toUpperCase(),
      chassis,
      engine,
    };

    // Actualizar la información del alquiler.
    contract.departureDate = departureDate;
    contract.departureTime = departureTime;
    contract.arrivalDate = arrivalDate;
    contract.arrivalTime = arrivalTime;

    // Actualizar kilometrajes.
    contract.departureKms = departureKms;
    contract.arrivalKms = arrivalKms;
    contract.kilometersTraveled = kilometersTraveled;

    // Actualizar equipamiento y estado del vehículo.
    contract.equipment = equipment;
    contract.fuelLevel = fuelLevel;
    contract.damageMarkers = damageMarkers;
    contract.vehicleObservations = vehicleObservations;
    contract.deliveredBy = deliveredBy;

    // Actualizar destino y recomendación.
    contract.destination = destination;
    contract.selectedLocation = selectedLocation;
    contract.locationDescription = locationDescription;
    contract.travelRecommendation = travelRecommendation;

    // Guardar el contrato existente, sin crear otro.
    await contract.save();

    return res.status(200).json({
      status: 'success',
      message: 'Contract updated successfully.',
      data: { contract },
    });
  } catch (error) {
    return next(error);
  }
};

// Obtener los contratos del trabajador autenticado.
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

// Obtener un contrato específico.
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
  updateContract,
  getMyContracts,
  getContractById,
};
