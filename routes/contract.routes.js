const express = require('express');
const contractController = require('../controllers/contract.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');

const { contractSchema } = require('../utils/contract.validation');
const {
  contractUpdateSchema,
} = require('../utils/contract.update.validation');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  validate(contractSchema),
  contractController.createContract,
);

router.get(
  '/',
  contractController.getMyContracts,
);

router.get(
  '/:id',
  contractController.getContractById,
);

// Actualizar un contrato existente
router.put(
  '/:id',
  validate(contractUpdateSchema),
  contractController.updateContract,
);

module.exports = router;
