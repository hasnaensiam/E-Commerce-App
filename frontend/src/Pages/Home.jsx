import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const loadProduct = async () => {
        try {
            const res = await api.get(
                `/products?search=${search}&category=${category}`
            );

            setProducts(res.data);
        } catch (error) {
            console.error("Error loading products:", error);
        }
    };

    useEffect(() => {
        loadProduct();
    }, [search, category]);

    const addToCart = async (productId) => {
        try {
            const userId = localStorage.getItem("userId");

            if (!userId) {
                alert("Please login to add items to cart");
                return;
            }

            const res = await api.post("/cart/add", {
                userId,
                productId,
            });

            console.log("Cart API response:", res.data);

            alert("Product added to cart!");

            // Notify Navbar
            window.dispatchEvent(new Event("cartUpdated"));
        } catch (error) {
            console.error(
                "Error adding product to cart:",
                error.response?.data || error
            );

            alert("Failed to add product to cart");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            {/* Search and Category */}
            <div className="max-w-6xl mx-auto mb-6">
                <div className="flex flex-col md:flex-row gap-3">

                    <input
                        type="text"
                        placeholder="Search Product"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="
                            flex-1
                            border border-gray-300
                            px-4 py-3
                            rounded-lg
                            bg-white
                            outline-none
                            focus:ring-2
                            focus:ring-blue-400
                        "
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="
                            w-full md:w-48
                            border border-gray-300
                            px-4 py-3
                            rounded-lg
                            bg-white
                            outline-none
                            focus:ring-2
                            focus:ring-blue-400
                        "
                    >
                        <option value="">All Categories</option>
                        <option value="Laptop">Laptop</option>
                        <option value="Phone">Phone</option>
                    </select>

                </div>
            </div>

            {/* Products */}
            <div className="
                max-w-6xl
                mx-auto
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-6
            ">

                {products.length > 0 ? (
                    products.map((product) => (
                        <div
                            key={product._id}
                            className="
                                bg-white
                                border border-gray-200
                                rounded-xl
                                overflow-hidden
                                shadow-sm
                                hover:shadow-lg
                                transition
                            "
                        >

                            {/* Product Image */}
                            <Link to={`/product/${product._id}`}>
                                <div className="
                                    w-full
                                    h-56
                                    bg-white
                                    flex
                                    items-center
                                    justify-center
                                    p-4
                                ">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="
                                            max-w-full
                                            max-h-full
                                            object-contain
                                        "
                                    />
                                </div>
                            </Link>

                            {/* Product Information */}
                            <div className="p-4">

                                <Link to={`/product/${product._id}`}>
                                    <h2 className="
                                        text-lg
                                        font-semibold
                                        text-gray-900
                                        hover:text-blue-600
                                    ">
                                        {product.title}
                                    </h2>
                                </Link>

                                <p className="
                                    text-lg
                                    font-bold
                                    text-gray-800
                                    mt-2
                                ">
                                    ৳{product.price}
                                </p>

                                <button
                                    onClick={() => addToCart(product._id)}
                                    className="
                                        mt-4
                                        w-full
                                        bg-blue-500
                                        hover:bg-blue-600
                                        text-white
                                        px-4
                                        py-2.5
                                        rounded-lg
                                        transition
                                    "
                                >
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    ))
                ) : (
                    <div className="
                        col-span-full
                        text-center
                        py-10
                        text-gray-500
                    ">
                        No products found.
                    </div>
                )}

            </div>
        </div>
    );
}