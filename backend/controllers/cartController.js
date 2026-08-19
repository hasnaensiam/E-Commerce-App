import Cart from "../models/Cart.js";

// Add product to cart
export const addToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "userId and productId are required"
            });
        }

        let cart = await Cart.findOne({ userId });

        // If user doesn't have a cart yet
        if (!cart) {
            cart = new Cart({
                userId,
                items: [
                    {
                        productId,
                        quantity: 1
                    }
                ]
            });
        } else {

            // Find product inside cart
            const item = cart.items.find(
                (i) => i.productId.toString() === productId.toString()
            );

            if (item) {
                // Product already exists
                item.quantity += 1;
            } else {
                // Product doesn't exist
                cart.items.push({
                    productId,
                    quantity: 1
                });
            }
        }

        await cart.save();

        // Populate product information
        await cart.populate("items.productId");

        res.status(200).json({
            message: "Product added to cart",
            cart
        });

    } catch (error) {
        console.error("Add to cart error:", error);

        res.status(500).json({
            message: "Error adding to cart",
            error: error.message
        });
    }
};

// Remove product from cart
export const removeFromCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            (item) =>
                item.productId.toString() !== productId.toString()
        );

        await cart.save();

        await cart.populate("items.productId");

        res.status(200).json({
            message: "Product removed from cart",
            cart
        });

    } catch (error) {
        console.error("Remove from cart error:", error);

        res.status(500).json({
            message: "Error removing from cart",
            error: error.message
        });
    }
};

// Update cart item quantity

export const updateCartItemQuantity = async (req, res) => {
    try {
        const {
            userId,
            productId,
            quantity
        } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            (i) =>
                i.productId.toString() === productId.toString()
        );

        if (!item) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        if (quantity <= 0) {
            cart.items = cart.items.filter(
                (i) =>
                    i.productId.toString() !== productId.toString()
            );
        } else {
            item.quantity = quantity;
        }

        await cart.save();

        await cart.populate("items.productId");

        res.status(200).json({
            message: "Cart item quantity updated",
            cart
        });

    } catch (error) {
        console.error("Update cart error:", error);

        res.status(500).json({
            message: "Error updating cart item quantity",
            error: error.message
        });
    }
};


// Get user's cart

export const getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        const cart = await Cart.findOne({ userId })
            .populate("items.productId");

        // User doesn't have a cart yet
        if (!cart) {
            return res.status(200).json({
                cart: {
                    userId,
                    items: []
                }
            });
        }

        res.status(200).json({
            cart
        });

    } catch (error) {
        console.error("Get cart error:", error);

        res.status(500).json({
            message: "Error fetching cart",
            error: error.message
        });
    }
};