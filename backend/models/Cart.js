import mongoose from "mongoose";

const CartSchema = new mongoose.Schema(
    {userId:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                required: true,
                ref: "Product"
            },
            quantity: {
                type: Number,
                default: 1
            }
        }
    ]
})

export default mongoose.model("Cart", CartSchema);