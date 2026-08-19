import express from 'express';
import{
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    getCart
}from '../controllers/cartController.js';

const router = express.Router();

//Add item to cart
router.post('/add', addToCart);

//Remove item from cart
router.post('/remove', removeFromCart);

//Update cart item quantity
router.put('/update', updateCartItemQuantity);

//Get user's cart
router.get('/:userId', getCart);

export default router;