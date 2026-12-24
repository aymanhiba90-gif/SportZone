
const axios = require("axios");

const channel3Products = new Map();

// Cache duration: 5 minutes
const CACHE_DURATION = 5 * 60 * 1000;

let allProductsCache = null;
let allProductsCacheTime = 0;

const categoryCache = new Map();

const searches = {
    running: "running shoes",
    basketball: "basketball shoes",
    bags: "sports bags",
    accessories: "sports accessories"
};

// Save products so the cart and product page can find them
const saveProducts = (products) => {
    (products || []).forEach(product => {
        if (product.id !== undefined && product.id !== null) {
            channel3Products.set(String(product.id), product);
        }
    });
};

// Display one category
const showProducts = async (req, res) => {
    try {
        const category = req.params.category;
        const query = searches[category];

        if (!query) {
            return res.status(404).send("Category not found.");
        }

        const cached = categoryCache.get(category);

        if (cached && Date.now() - cached.time < CACHE_DURATION) {
            return res.render("apiProducts", {
                title: "SportZone - " + category,
                products: cached.products
            });
        }

        if (!process.env.CHANNEL3_API_KEY) {
            throw new Error("Channel3 API key is missing.");
        }

        console.log("Fetching products from Channel3:", category);

        const response = await axios.post(
            "https://api.trychannel3.com/v1/search",
            {
                query: query,
                limit: 10
            },
            {
                headers: {
                    "x-api-key": process.env.CHANNEL3_API_KEY,
                    "Content-Type": "application/json"
                },
                timeout: 30000
            }
        );

        const products = response.data.products || [];

        saveProducts(products);

        categoryCache.set(category, {
            products: products,
            time: Date.now()
        });

        res.render("apiProducts", {
            title: "SportZone - " + category,
            products: products
        });

    } catch (error) {
        console.error(
            "Channel3 API Error:",
            error.response?.data || error.message
        );

        res.status(500).send("Could not retrieve products from Channel3.");
    }
};

// Display all four categories
const showAllProducts = async (req, res) => {
    try {
        if (
            allProductsCache &&
            Date.now() - allProductsCacheTime < CACHE_DURATION
        ) {
            console.log("Using cached SportZone products.");

            return res.render("allProducts", {
                title: "SportZone - All Products",
                categories: allProductsCache
            });
        }

        if (!process.env.CHANNEL3_API_KEY) {
            throw new Error("Channel3 API key is missing.");
        }

        console.log("Fetching all products from Channel3...");

        const categories = Object.entries(searches);

        const results = await Promise.all(
            categories.map(async ([category, query]) => {
                const response = await axios.post(
                    "https://api.trychannel3.com/v1/search",
                    {
                        query: query,
                        limit: 10
                    },
                    {
                        headers: {
                            "x-api-key": process.env.CHANNEL3_API_KEY,
                            "Content-Type": "application/json"
                        },
                        timeout: 30000
                    }
                );

                const products = response.data.products || [];

                saveProducts(products);

                const firstProduct = products[0];

                console.log(
                    "PRODUCT PRICE:",
                    JSON.stringify(firstProduct?.offers?.[0]?.price)
                );

                return {
                    name: category,
                    products: products
                };
            })
        );

        allProductsCache = results;
        allProductsCacheTime = Date.now();

        results.forEach(category => {
            categoryCache.set(category.name, {
                products: category.products,
                time: Date.now()
            });
        });

        res.render("allProducts", {
            title: "SportZone - All Products",
            categories: results
        });

    } catch (error) {
        console.error("CHANNEL3 ERROR DETAILS:");
        console.error("Message:", error.message);
        console.error("Code:", error.code);
        console.error("Response:", error.response?.data);

        res.status(500).send("Could not retrieve all products from Channel3.");
    }
};

// Display one product's details
const showProductDetails = (req, res) => {
    try {
        const product = getChannel3Product(req.params.id);

        if (!product) {
            return res.status(404).send(
                "Product not found. Please return to the Shop and try again."
            );
        }

        res.render("productDetails", {
            title: "SportZone - " + product.title,
            product: product
        });

    } catch (error) {
        console.error("Product details error:", error.message);
        res.status(500).send("Could not display product details.");
    }
};

// Find a saved Channel3 product by ID
const getChannel3Product = (productId) => {
    return channel3Products.get(String(productId));
};

module.exports = {
    showProducts,
    showAllProducts,
    showProductDetails,
    getChannel3Product
};

