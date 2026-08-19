import Address from "../models/Address.js";

export const saveAddress = async (req, res) => {
    try {
        const address = await Address.create(req.body);
        res.json({ message: "Address saved successfully", address });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//get address by userId
export const getAddress = async (req, res) => {
    try {
        const { userId } = req.params;
        const addresses = await Address.find({ userId });
        res.json({ addresses });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};