import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Checkout() {
    const userId = localStorage.getItem("userId");

    const [address, setAddress] = useState([]);
    const [cart, setCart] = useState({
        items: []
    });

    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [selectAddress, setSelectAddress] = useState(null);

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        const loadCheckoutData = async () => {
            try {
                // Load Cart
                const cartRes = await api.get(`/cart/${userId}`);

                console.log("Cart response:", cartRes.data);

                const cartData = cartRes.data?.cart || cartRes.data;

                setCart({
                    items: cartData?.items || []
                });

                // Load Addresses
                const addressRes = await api.get(`/address/${userId}`);

                console.log("Address response:", addressRes.data);

                const addressData =
                    addressRes.data?.addresses || addressRes.data;

                const addressList = Array.isArray(addressData)
                    ? addressData
                    : [];

                setAddress(addressList);

                // Select first address by default
                if (addressList.length > 0) {
                    setSelectAddress(addressList[0]);
                }

            } catch (error) {
                console.error("Checkout loading error:", error);

                setCart({
                    items: []
                });

                setAddress([]);
            } finally {
                setLoading(false);
            }
        };

        loadCheckoutData();
    }, [userId, navigate]);

    // Loading
    if (loading) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <p>Loading checkout...</p>
            </div>
        );
    }

    // Calculate total
    const total = (cart?.items || []).reduce(
        (sum, item) => {
            const price = item.productId?.price || 0;
            const quantity = item.quantity || 0;

            return sum + quantity * price;
        },
        0
    );

    // Place Order
    const placeOrder = async () => {
    if (!selectAddress) {
        alert("Please select an address.");
        return;
    }

    try {
        const res = await api.post("/order/place", {
            userId,
            address: selectAddress,
        });

        alert("Order placed successfully");

        navigate(`/order-success/${res.data.orderId}`);

    } catch (error) {
        console.error("Order placement error:", error);

        alert(
            error.response?.data?.message ||
            "Failed to place order"
        );
    }
};

    return (
        <div className="max-w-4xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-6">
                Checkout
            </h1>

            {/* Address Section */}
            <h2 className="font-semibold text-lg mb-3">
                Select Address
            </h2>

            {address.length === 0 ? (
                <p className="text-gray-500 mb-6">
                    No address found.
                </p>
            ) : (
                address.map((addr) => (
                    <label
                        key={addr._id}
                        className="block border p-3 rounded cursor-pointer mb-3"
                    >
                        <input
                            type="radio"
                            name="address"
                            checked={
                                selectAddress?._id === addr._id
                            }
                            onChange={() =>
                                setSelectAddress(addr)
                            }
                            className="mr-2"
                        />

                        <strong>
                            {addr.fullName}
                        </strong>

                        <p className="text-sm">
                            {addr.addressLine},{" "}
                            {addr.city},{" "}
                            {addr.state} -{" "}
                            {addr.pinCode}
                        </p>

                        <p>
                            {addr.phone}
                        </p>
                    </label>
                ))
            )}

            {/* Order Summary */}
            <h2 className="font-semibold text-lg mb-3 mt-6">
                Order Summary
            </h2>

            {cart.items.length === 0 ? (
                <p className="text-gray-500">
                    Your cart is empty.
                </p>
            ) : (
                <>
                    {cart.items.map((item) => (
                        <div
                            key={item._id}
                            className="flex justify-between border-b py-3"
                        >
                            <div>
                                <p className="font-medium">
                                    {item.productId?.title}
                                </p>

                                <p className="text-gray-500">
                                    Quantity: {item.quantity}
                                </p>
                            </div>

                            <p>
                                $
                                {(item.productId?.price || 0) *
                                    (item.quantity || 0)}
                            </p>
                        </div>
                    ))}

                    <p className="font-bold text-lg mt-4">
                        Total Amount: ${total}
                    </p>
                </>
            )}

            {/* Place Order */}
            <button
                onClick={placeOrder}
                disabled={
                    cart.items.length === 0 ||
                    !selectAddress
                }
                className="mt-6 w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white p-2 rounded"
            >
                Place Order (COD)
            </button>

        </div>
    );
}