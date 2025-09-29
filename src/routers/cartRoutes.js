const express = require('express');
const router = express.Router();
const {addItem, getAllItems, getCartTotal, updateCartItem, deleteCartItem, clearCart, cartInfo} = require('../controllers/cartController');


router.post('/cart', addItem);

router.get('/cart', getAllItems);

router.get('/cart/total', getCartTotal);

router.put('/cart/:id', updateCartItem);

router.delete('/cart/:id', deleteCartItem);

router.delete('/cart', clearCart);

router.get('/cart/info', cartInfo);

module.exports = router;
