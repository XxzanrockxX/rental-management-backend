const express = require('express');
const customerController = require('../controllers/customer.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { customerSchema } = require('../utils/customer.validation');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  validate(customerSchema),
  customerController.createCustomer,
);

router.get(
  '/',
  customerController.getAllCustomers,
);

router.patch(
  '/:nationalId',
  validate(customerSchema),
  customerController.updateCustomerById,
);

router.get(
  '/:nationalId',
  customerController.getCustomerById,
);

module.exports = router;
