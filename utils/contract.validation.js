const Joi = require('joi');

const contractSchema = Joi.object({
  // Identificación del cliente y vehículo
  nationalId: Joi.string()
    .trim()
    .pattern(/^\d{10}$/)
    .required(),

  plate: Joi.string()
    .trim()
    .uppercase()
    .min(5)
    .max(10)
    .required(),

  // Fechas y horas
  departureDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required(),

  departureTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
    .required(),

  arrivalDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .allow('', null)
    .default(null),

  arrivalTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
    .allow('')
    .default(''),

  // Kilometraje
  departureKms: Joi.number()
    .min(0)
    .allow(null)
    .empty('')
    .default(null),

  arrivalKms: Joi.number()
    .min(0)
    .allow(null)
    .empty('')
    .default(null),

  kilometersTraveled: Joi.number()
    .min(0)
    .allow(null)
    .empty('')
    .default(null),

  // Equipamiento
  equipment: Joi.array()
    .items(Joi.string().trim())
    .default([]),

  // Combustible
  fuelLevel: Joi.number()
    .integer()
    .min(0)
    .max(10)
    .required(),

  // Daños del vehículo
  damageMarkers: Joi.array()
    .items(
      Joi.object({
        x: Joi.number().min(0).max(100).required(),
        y: Joi.number().min(0).max(100).required(),
      }),
    )
    .default([]),

  // Observaciones
  vehicleObservations: Joi.string()
    .trim()
    .allow('')
    .default(''),

  deliveredBy: Joi.string()
    .trim()
    .allow('')
    .default(''),

  // Destino
  destination: Joi.string()
    .trim()
    .required(),

  selectedLocation: Joi.object({
    name: Joi.string().required(),
    latitude: Joi.number().min(-90).max(90).required(),
    longitude: Joi.number().min(-180).max(180).required(),
    admin1: Joi.string().allow('').default(''),
    country: Joi.string().allow('').default(''),
  }).required(),

  locationDescription: Joi.string()
    .allow('')
    .default(''),

  // Recomendación meteorológica
  travelRecommendation: Joi.string()
    .allow('')
    .default(''),
})
  .custom((value, helpers) => {
    // Validar fecha y hora de llegada solo si ambas existen
    if (value.arrivalDate && value.arrivalTime) {
      const departure = `${value.departureDate}T${value.departureTime}`;
      const arrival = `${value.arrivalDate}T${value.arrivalTime}`;

      if (arrival < departure) {
        return helpers.error('contract.arrivalBeforeDeparture');
      }
    }

    // Validar kilometraje solo cuando ambos valores existen
    if (
      value.departureKms !== null
      && value.departureKms !== undefined
      && value.arrivalKms !== null
      && value.arrivalKms !== undefined
      && value.arrivalKms < value.departureKms
    ) {
      return helpers.error('contract.invalidMileage');
    }

    return value;
  })
  .messages({
    'contract.arrivalBeforeDeparture':
      'Arrival date and time cannot be before departure.',
    'contract.invalidMileage':
      'Arrival mileage cannot be lower than departure mileage.',
  });

module.exports = { contractSchema };
