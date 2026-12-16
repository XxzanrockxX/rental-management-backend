const Joi = require('joi');

const vehicleSchema = Joi.object({
  plate: Joi.string()
    .trim()
    .uppercase()
    .min(5)
    .max(10)
    .required(),

  brand: Joi.string()
    .trim()
    .max(100)
    .required(),

  model: Joi.string()
    .trim()
    .max(100)
    .required(),

  year: Joi.number()
    .integer()
    .min(1900)
    .max(new Date().getFullYear() + 1)
    .required(),

  color: Joi.string()
    .trim()
    .max(50)
    .required(),

  chassis: Joi.string()
    .trim()
    .uppercase()
    .required(),

  engine: Joi.string()
    .trim()
    .uppercase()
    .required(),

  isActive: Joi.boolean()
    .default(true),
});

module.exports = { vehicleSchema };
