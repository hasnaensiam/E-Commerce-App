import Product from '../models/product.js';

// Create product
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        console.error('CREATE PRODUCT ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// Get all products
export const getProducts = async (req, res) => {
    try {
        const {search, category} = req.query;

        let filter ={};
        if(search){
            filter.title = {$regex: search,$options: 'i'};
        }
        if(category){
            filter.category=category;
        }
        const products = await Product
            .find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json(products);

    } catch (error) {
        console.error('GET PRODUCTS ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// Update a product
export const updateProduct = async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!updated) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product updated successfully',
            updated
        });

    } catch (error) {
        console.error('UPDATE PRODUCT ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};


// Delete product
export const deleteProduct = async (req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        console.error('DELETE PRODUCT ERROR:', error);

        res.status(500).json({
            message: 'Server Error',
            error: error.message
        });
    }
};