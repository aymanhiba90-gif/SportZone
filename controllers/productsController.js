
const products = [
    {
        name: "Air Running Pro",
        category: "Running",
        price: 89.99,
        description: "Lightweight shoes for comfortable running.",
        image: "/images/running/running1.jpg"
    },
    {
        name: "Court Basketball X",
        category: "Basketball",
        price: 109.99,
        description: "Comfortable shoes for the basketball court.",
        image: "/images/basketball/basketball1.jpg"
    },
    {
        name: "Sport Training Bag",
        category: "Bags",
        price: 39.99,
        description: "A practical bag for your sports equipment.",
        image: "/images/bags/bag1.jpg"
    },
    {
        name: "Sport Water Bottle",
        category: "Accessories",
        price: 14.99,
        description: "A reusable bottle for your training sessions.",
        image: "/images/accessories/bottle1.jpg"
    }
];

const showProducts = (req, res) => {
    res.render("products", {
        title: "SportZone - Our Products",
        products: products
    });
};

module.exports = {
    showProducts
};
