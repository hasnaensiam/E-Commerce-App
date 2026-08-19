import { useParams, useNavigate } from "react-router";

export default function OrderSuccess() {
    const { id } = useParams();
    const navigate = useNavigate();

    const goHome = () => {
        navigate("/");
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen">

            <h1 className="text-3xl font-bold mb-4">
                Order Placed Successfully!
            </h1>

            <p className="text-lg mb-6">
                Your order ID is:{" "}
                <span className="font-semibold">
                    {id}
                </span>
            </p>

            <button
                onClick={goHome}
                className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
            >
                Continue Shopping
            </button>

        </div>
    );
}