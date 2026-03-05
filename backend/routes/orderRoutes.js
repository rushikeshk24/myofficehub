const express = require('express');
const {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

// Read operations for admins, creation can be for any authenticated user
router.get('/', auth('admin'), getOrders);
router.get('/:id', auth('admin'), getOrderById);
router.post('/', auth(), createOrder);
router.put('/:id', auth('admin'), updateOrder);
router.delete('/:id', auth('admin'), deleteOrder);

module.exports = router;

