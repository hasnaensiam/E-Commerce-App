import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";

export const placeOrder = async (req, res) => {
    try {
        const { userId, address } = req.body;

        // Get cart
        const cart = await Cart.findOne({ userId }).populate("items.productId");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        // Prepare order items
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price,
        }));

        // Calculate total amount
        const totalAmount = orderItems.reduce(
            (total, item) =>
                total + (item.price * item.quantity),
            0
        );

        // Deduct stock
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.productId._id,
                {
                    $inc: {
                        stock: -item.quantity
                    }
                }
            );
        }

        // Create order
        const order = await Order.create({
            userId,
            address,
            items: orderItems,
            totalAmount,
            paymentMethod: "COD",
        });

        // Clear cart
        await Cart.findOneAndUpdate(
            { userId },
            { items: [] }
        );

        // Send order ID to frontend
        res.status(201).json({
            message: "Order placed successfully",
            orderId: order._id
        });

    } catch (error) {
        console.error("Place order error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};