import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/auth/login", form);

            // Save login information
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("userId", res.data.user.id);

            // Tell Navbar that login status changed
            window.dispatchEvent(new Event("authChanged"));

            setMsg("Login successful");

            // Go to Home
            setTimeout(() => {
                navigate("/");
            }, 1000);

        } catch (err) {
            console.error("Login error:", err);

            setMsg(
                err.response?.data?.message ||
                "An error occurred"
            );
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">

            <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">

                <h2 className="text-2xl font-semibold mb-6 text-center">
                    Login
                </h2>

                {msg && (
                    <div className="mb-4 text-center text-sm font-medium">
                        {msg}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="
                            w-full
                            px-4
                            py-2
                            border
                            border-gray-300
                            rounded-md
                            focus:outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="
                            w-full
                            px-4
                            py-2
                            border
                            border-gray-300
                            rounded-md
                            focus:outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                    <button
                        type="submit"
                        className="
                            w-full
                            bg-blue-500
                            text-white
                            py-2
                            rounded-md
                            hover:bg-blue-600
                            focus:outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}