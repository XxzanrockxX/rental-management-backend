const Customer = require('../models/customer.model');
const AppError = require('../utils/AppError');

const createCustomer = async (req, res, next) => {
  try {
    const existingCustomer = await Customer.findOne({
      nationalId: req.body.nationalId,
    });

    if (existingCustomer) {
      return next(new AppError('This identification number is already registered.', 409));
    }

    const customer = await Customer.create(req.body);

    return res.status(201).json({
      status: 'success',
      message: 'Customer registered successfully.',
      data: { customer },
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(new AppError('This identification number is already registered.', 409));
    }

    return next(error);
  }
};

const updateCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findOneAndUpdate(
      { nationalId: req.params.nationalId },
      {
        $set: {
          fullName: req.body.fullName,
          address: req.body.address,
          email: req.body.email,
          phone: req.body.phone,
          workReference: req.body.workReference || '',
          workReferencePhone: req.body.workReferencePhone || '',
          personalReference: req.body.personalReference || '',
          personalReferencePhone: req.body.personalReferencePhone || '',
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!customer) {
      return next(new AppError('Customer not found.', 404));
    }

    return res.status(200).json({
      status: 'success',
      message: 'Customer updated successfully.',
      data: { customer },
    });
  } catch (error) {
    return next(error);
  }
};

const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findOne({
      nationalId: req.params.nationalId,
    });

    if (!customer) {
      return next(new AppError('Customer not found.', 404));
    }

    return res.status(200).json({
      status: 'success',
      data: { customer },
    });
  } catch (error) {
    return next(error);
  }
};

const getAllCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find().sort({ fullName: 1 });

    return res.status(200).json({
      status: 'success',
      results: customers.length,
      data: { customers },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createCustomer,
  updateCustomerById,
  getCustomerById,
  getAllCustomers,
};
