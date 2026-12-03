const Joi = require('joi');

const customerSchema = Joi.object({
  nationalId: Joi.string()
    .trim()
    .pattern(/^\d{10}$/)
    .required(),

  fullName: Joi.string()
    .trim()
    .min(3)
    .max(150)
    .required(),

  address: Joi.string()
    .trim()
    .max(250)
    .required(),

  email: Joi.string()
    .trim()
    .lowercase()
    .email()
    .max(254)
    .required(),

  phone: Joi.string()
    .trim()
    .required(),

  workReference: Joi.string()
    .trim()
    .allow('')
    .default(''),

  workReferencePhone: Joi.string()
    .trim()
    .allow('')
    .default(''),

  personalReference: Joi.string()
    .trim()
    .allow('')
    .default(''),

  personalReferencePhone: Joi.string()
    .trim()
    .allow('')
    .default(''),
});

module.exports = { customerSchema };
