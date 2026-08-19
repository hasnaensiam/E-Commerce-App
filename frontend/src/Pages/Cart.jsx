import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Cart() {
    const [cart, setCart] = useState({
        items: []
    });

    const [loading, setLoading] = useState(true);

    const userId = localStorage.getItem("userId");
    const navigate = useNavigate();


    // ==========================================
    // LOAD CART
    // ==========================================
    const loadCart = async () => {
        try {
            if (!userId) {
                setLoading(false);
                return;
            }

            const res = await api.get(`/cart/${userId}`);

            console.log("Cart API response:", res.data);

            // Make sure cart always has items
            if (res.data?.cart) {
                setCart({
                    ...res.data.cart,
                    items: Array.isArray(res.data.cart.items)
                        ? res.data.cart.items
                        : []
                });
            } else {
                setCart({
                    items: []
                });
            }

        } catch (error) {
            console.error("Error loading cart:", error);

            setCart({
                items: []
            });

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        loadCart();
    }, []);


    // ==========================================
    // UPDATE CART COUNT
    // ==========================================
    const updateCartCount = (cartData) => {
        const items = Array.isArray(cartData?.items)
            ? cartData.items
            : [];

        const count = items.reduce(
            (sum, item) => sum + Number(item.quantity || 0),
            0
        );

        localStorage.setItem("cartCount", count);

        window.dispatchEvent(
            new Event("cartUpdated")
        );
    };


    // ==========================================
    // REMOVE PRODUCT
    // ==========================================
    const removeFromCart = async (productId) => {
        try {
            const res = await api.post(
                "/cart/remove",
                {
                    userId,
                    productId
                }
            );

            const updatedCart = {
                ...res.data.cart,
                items: Array.isArray(res.data.cart?.items)
                    ? res.data.cart.items
                    : []
            };

            setCart(updatedCart);

            updateCartCount(updatedCart);

        } catch (error) {
            console.error(
                "Error removing product:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Error removing product"
            );
        }
    };


    // ==========================================
    // UPDATE QUANTITY
    // ==========================================
    const updateQuantity = async (
        productId,
        quantity
    ) => {

        // Don't allow quantity below 1
        if (quantity < 1) {
            return;
        }

        try {
            const res = await api.put(
                "/cart/update",
                {
                    userId,
                    productId,
                    quantity
                }
            );

            const updatedCart = {
                ...res.data.cart,
                items: Array.isArray(res.data.cart?.items)
                    ? res.data.cart.items
                    : []
            };

            setCart(updatedCart);

            updateCartCount(updatedCart);

        } catch (error) {
            console.error(
                "Error updating quantity:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Error updating quantity"
            );
        }
    };


    // ==========================================
    // LOADING
    // ==========================================
    if (loading) {
        return (
            <div className="p-6">
                <h2 className="text-2xl font-bold">
                    Loading cart...
                </h2>
            </div>
        );
    }


    // ==========================================
    // NOT LOGGED IN
    // ==========================================
    if (!userId) {
        return (
            <div className="p-6">
                <h2 className="text-2xl font-bold">
                    Please login first
                </h2>
            </div>
        );
    }


    // ==========================================
    // ALWAYS USE SAFE ITEMS ARRAY
    // ==========================================
    const items = Array.isArray(cart?.items)
        ? cart.items
        : [];


    // ==========================================
    // EMPTY CART
    // ==========================================
    if (items.length === 0) {
        return (
            <div className="max-w-4xl mx-auto p-6">

                <h2 className="text-3xl font-bold mb-6">
                    Shopping Cart
                </h2>

                <div className="border rounded p-6">
                    <p className="text-gray-600">
                        Your cart is empty.
                    </p>
                </div>

            </div>
        );
    }


    // ==========================================
    // CALCULATE TOTAL
    // ==========================================
    const total = items.reduce(
        (sum, item) => {

            const product = item.productId;

            if (!product) {
                return sum;
            }

            return (
                sum +
                Number(product.price || 0) *
                Number(item.quantity || 0)
            );
        },
        0
    );


    return (
        <div className="max-w-4xl mx-auto p-6">

            <h2 className="text-3xl font-bold mb-6">
                Shopping Cart
            </h2>


            {/* CART ITEMS */}
            {items.map((item) => {

                const product = item.productId;

                // If product wasn't populated
                if (!product) {
                    return null;
                }

                return (
                    <div
                        key={product._id}
                        className="border p-4 mb-4 rounded flex items-center justify-between"
                    >

                        {/* PRODUCT INFORMATION */}
                        <div className="flex items-center gap-4">

                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-24 h-24 object-cover rounded"
                            />

                            <div>

                                <h3 className="text-xl font-semibold">
                                    {product.title}
                                </h3>

                                <p className="text-gray-600">
                                    {product.category}
                                </p>

                                <p className="font-bold">
                                    ${product.price}
                                </p>

                            </div>

                        </div>


                        {/* QUANTITY */}
                        <div className="flex items-center gap-3">

                            <button
                                onClick={() =>
                                    updateQuantity(
                                        product._id,
                                        item.quantity - 1
                                    )
                                }
                                disabled={item.quantity <= 1}
                                className="bg-gray-200 px-3 py-1 rounded disabled:opacity-50"
                            >
                                -
                            </button>


                            <span className="font-semibold">
                                {item.quantity}
                            </span>


                            <button
                                onClick={() =>
                                    updateQuantity(
                                        product._id,
                                        item.quantity + 1
                                    )
                                }
                                className="bg-gray-200 px-3 py-1 rounded"
                            >
                                +
                            </button>

                        </div>


                        {/* REMOVE */}
                        <button
                            onClick={() =>
                                removeFromCart(product._id)
                            }
                            className="text-red-500 hover:underline"
                        >
                            Remove
                        </button>

                    </div>
                );
            })}


            {/* TOTAL */}
            <div className="border-t pt-6 mt-6 text-right">

                <h3 className="text-2xl font-bold">
                    Total: ${total}
                </h3>

                <button
                    onClick={() => navigate("/checkout-address")}
                    className="mt-4 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
                >
                    Checkout
                </button>

            </div>

        </div>
    );
}