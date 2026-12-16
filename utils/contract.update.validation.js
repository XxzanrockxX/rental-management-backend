const Joi = require('joi');

const contractUpdateSchema = Joi.object({
  // Datos históricos del cliente
  nationalId: Joi.string().trim().pattern(/^\d{10}$/).required(),
  fullName: Joi.string().trim().min(3).max(150)
    .required(),
  address: Joi.string().trim().max(250).required(),
  email: Joi.string().trim().lowercase().email()
    .max(254)
    .required(),
  phone: Joi.string().trim().required(),
  workReference: Joi.string().trim().allow('').default(''),
  workReferencePhone: Joi.string().trim().allow('').default(''),
  personalReference: Joi.string().trim().allow('').default(''),
  personalReferencePhone: Joi.string().trim().allow('').default(''),

  // Datos históricos del vehículo
  plate: Joi.string().trim().uppercase().min(5)
    .max(10)
    .required(),
  brand: Joi.string().trim().max(100).required(),
  model: Joi.string().trim().max(100).required(),
  year: Joi.number().integer().min(1900).max(new Date().getFullYear() + 1)
    .required(),
  color: Joi.string().trim().max(50).required(),
  chassis: Joi.string().trim().uppercase().required(),
  engine: Joi.string().trim().uppercase().required(),

  // Fechas y horas
  departureDate: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).required(),
  departureTime: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).required(),
  arrivalDate: Joi.string().pattern(/^\d{4}-\d{2}-\d{2}$/).allow('', null).default(null),
  arrivalTime: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).allow('').default(''),

  // Kilometraje
  departureKms: Joi.number().min(0).allow(null).empty('')
    .default(null),
  arrivalKms: Joi.number().min(0).allow(null).empty('')
    .default(null),
  kilometersTraveled: Joi.number().min(0).allow(null).empty('')
    .default(null),

  // Equipamiento
  equipment: Joi.array().items(Joi.string().trim()).default([]),

  // Combustible
  fuelLevel: Joi.number().integer().min(0).max(10)
    .required(),

  // Daños
  damageMarkers: Joi.array()
    .items(
      Joi.object({
        x: Joi.number().min(0).max(100).required(),
        y: Joi.number().min(0).max(100).required(),
      }),
    )
    .default([]),

  // Observaciones
  vehicleObservations: Joi.string().trim().allow('').default(''),
  deliveredBy: Joi.string().trim().allow('').default(''),

  // Destino
  destination: Joi.string().trim().required(),
  selectedLocation: Joi.object({
    name: Joi.string().required(),
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required(),
    admin1: Joi.string().allow('').default(''),
    country: Joi.string().allow('').default(''),
  }).required(),

  locationDescription: Joi.string().allow('').default(''),
  travelRecommendation: Joi.string().allow('').default(''),
})
  .custom((value, helpers) => {
    if (Boolean(value.arrivalDate) !== Boolean(value.arrivalTime)) {
      return helpers.error('contract.incompleteArrival');
    }

    if (value.arrivalDate && value.arrivalTime) {
      const departure = `${value.departureDate}T${value.departureTime}`;
      const arrival = `${value.arrivalDate}T${value.arrivalTime}`;

      if (arrival < departure) {
        return helpers.error('contract.arrivalBeforeDeparture');
      }
    }

    if (
      value.departureKms !== null
      && value.arrivalKms !== null
      && value.arrivalKms < value.departureKms
    ) {
      return helpers.error('contract.invalidMileage');
    }

    return value;
  })
  .messages({
    'contract.incompleteArrival':
      'La fecha y hora de llegada deben completarse juntas.',
    'contract.arrivalBeforeDeparture':
      'La llegada no puede ser anterior a la salida.',
    'contract.invalidMileage':
      'El kilometraje de llegada no puede ser inferior al de salida.',
  });

module.exports = { contractUpdateSchema };
