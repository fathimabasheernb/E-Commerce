const Product = require("../models/productModel");
const createProduct = async (req, res) => {
    try {
        const {
            productName,
            description,
            category,
            brand,
            price,
            discountPrice,
            quantity,
            color,
            size,
            image
        } = req.body;
        const product = await Product.create({
            productName,
            description,
            category,
            brand,
            price,
            discountPrice,
            quantity,
            color,
            size,
            image
        });
        res.status(201).json({
            message: "Product Created Successfully",
            product
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            message: "Products fetched successfully",
            count: products.length,
            products
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product fetched successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const updateProduct = async (req, res) => {
    try {
        const {
            productName,
            description,
            category,
            brand,
            price,
            discountPrice,
            quantity,
            color,
            size,
            image
        } = req.body;

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                productName,
                description,
                category,
                brand,
                price,
                discountPrice,
                quantity,
                color,
                size,
                image
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product Updated Successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const searchProducts = async (req, res) => {
    try {
        const { search } = req.query;

        if (!search || !search.trim()) {
            return res.status(400).json({
                message: "Please enter a search value"
            });
        }

        const products = await Product.find({
            $or: [
                {
                    productName: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    category: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    brand: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    color: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ]
        });

        res.status(200).json({
            message: "Products searched successfully",
            count: products.length,
            products
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    searchProducts,
    deleteProduct
};