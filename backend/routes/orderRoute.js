const express = require('express');
const { buyProductsFromCart, updateOrderStatus } = require('../controllers/orderControl');

const router = express.Router();

router.route('/checkout').post(buyProductsFromCart);
router.route('/update-order-status/:_id').put(updateOrderStatus);

module.exports = router