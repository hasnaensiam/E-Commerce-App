import { useState } from "react";
import api from "../api/axios";

export default function Signup() { 
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [msg, setMsg] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault(); 

        try {
            const response = await api.post("/auth/signup", form);
            setMsg(response.data.msg || "Signup successful!");
        }catch (err) {
            setMsg(err.response?.data?.msg || "An error occurred. Please try again.");
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
                {msg && (
                    <div className="mb-4 text-center text-sm text-blue-600 font-medium">
                        {msg}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="Name" 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" 
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg 
                    hover:bg-blue-600 transition duration-300">Sign Up</button>
                </form>
            </div>
        </div>
    )
}