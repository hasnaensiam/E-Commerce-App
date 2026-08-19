import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../api/axios";

export default function Navbar() {
    const [cartCount, setCartCount] = useState(0);
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("userId")
    );

    // Load Cart Count

    const loadCart = async () => {
        const userId = localStorage.getItem("userId");

        if (!userId) {
            setCartCount(0);
            return;
        }

        try {
            const res = await api.get(`/cart/${userId}`);

            console.log("Navbar Cart Response:", res.data);

            const items = res.data?.cart?.items || [];

            const count = items.reduce(
                (sum, item) => sum + (item.quantity || 0),
                0
            );

            setCartCount(count);

            localStorage.setItem("cartCount", count);

        } catch (error) {
            console.error("Error loading cart:", error);
            setCartCount(0);
        }
    };

    // Check Login Status

    const checkLoginStatus = () => {
        const userId = localStorage.getItem("userId");

        setIsLoggedIn(!!userId);

        if (userId) {
            loadCart();
        } else {
            setCartCount(0);
        }
    };

    // On Component Load

    useEffect(() => {
        checkLoginStatus();

        // Cart update event
        const handleCartUpdated = () => {
            loadCart();
        };

        // Login / Logout event
        const handleAuthChanged = () => {
            checkLoginStatus();
        };

        window.addEventListener(
            "cartUpdated",
            handleCartUpdated
        );

        window.addEventListener(
            "authChanged",
            handleAuthChanged
        );

        return () => {
            window.removeEventListener(
                "cartUpdated",
                handleCartUpdated
            );

            window.removeEventListener(
                "authChanged",
                handleAuthChanged
            );
        };
    }, []);

    // Logout
    
    const handleLogout = () => {
        // Remove login information
        localStorage.removeItem("userId");
        localStorage.removeItem("cartCount");

        // Update Navbar immediately
        setIsLoggedIn(false);
        setCartCount(0);

        // Notify other components
        window.dispatchEvent(new Event("authChanged"));

        // Go to home
        window.location.href = "/";
    };

    return (
        <nav className="flex justify-between items-center px-8 py-4 border-b bg-white">

            {/* 
                Logo
            */}
            <Link
                to="/"
                className="text-xl font-bold"
            >
                E-Commerce
            </Link>

            {/* 
                Navigation
            */}
            <div className="flex items-center gap-6">

                {/* Home */}
                <Link
                    to="/"
                    className="hover:text-blue-500"
                >
                    Home
                </Link>

                {/* Cart */}
                <Link
                    to="/cart"
                    className="hover:text-blue-500"
                >
                    Cart

                    {isLoggedIn && cartCount > 0 && (
                        <span className="ml-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            {cartCount}
                        </span>
                    )}
                </Link>

                {/* 
                    Logged In / Logged Out
                */}

                {isLoggedIn ? (

                    
                    // Logged In
                    
                    <button
                        onClick={handleLogout}
                        className="hover:text-red-500"
                    >
                        Logout
                    </button>

                ) : (

                    // Not Logged In
                   
                    <>
                        <Link
                            to="/login"
                            className="hover:text-blue-500"
                        >
                            Login
                        </Link>

                        <Link
                            to="/signup"
                            className="hover:text-green-500"
                        >
                            Signup
                        </Link>
                    </>

                )}

            </div>
        </nav>
    );
}