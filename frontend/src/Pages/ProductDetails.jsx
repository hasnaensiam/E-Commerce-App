import { useEffect,useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router";

export default function ProductDetails(){
    const {id} = useParams();
    const [product,setProduct] = useState(null);

    const loadProduct = async () => {
        const res = await api.get(`/products/`);
        const productData = res.data.find((item) => item._id === id);
        setProduct(productData);
    }

    useEffect(() => {
        loadProduct();
    }, []);

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <img src={product.image} alt={product.title} className="w-full h-96 object-cover mb-4" />
            <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-gray-800 font-bold">${product.price}</p>

            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
                Add to Cart
            </button>
        </div>
    );
}