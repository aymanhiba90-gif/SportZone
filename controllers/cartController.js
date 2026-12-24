const channel3Controller = require("./channel3Controller");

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

const showCart = (req, res) => {
    const cart = req.session.cart || [];
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    res.render("cart", {
        title: "SportZone - Shopping Cart",
        cart,
        total
    });
};

const addToCart = (req, res) => {
    const productName = req.body.productName;
    const productId = req.body.productId;
    let product;

    if (productId) {
        const channel3Product =
            channel3Controller.getChannel3Product(productId);

        if (channel3Product) {
            const offer = channel3Product.offers?.[0];
            const priceInfo = offer?.price;

            if (!priceInfo || typeof priceInfo.price !== "number") {
                return res.status(400).send("Product price is unavailable.");
            }

            product = {
                id: channel3Product.id,
                name: channel3Product.title,
                category: channel3Product.category || "Sports",
                price: priceInfo.price,
                currency: priceInfo.currency || "USD",
                description: channel3Product.description || "",
                image: channel3Product.images?.[0]?.url || ""
            };
        }
    } else {
        product = products.find(p => p.name === productName);
    }

    if (!product) {
        return res.status(404).send(
            "Product not found. Please refresh the products page."
        );
    }

    if (!req.session.cart) {
        req.session.cart = [];
    }

    const existingProduct = req.session.cart.find(item =>
        product.id
            ? String(item.id) === String(product.id)
            : item.name === product.name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        req.session.cart.push({
            ...product,
            quantity: 1
        });
    }

    res.redirect("/cart");
};

const removeFromCart = (req, res) => {
    const productName = req.body.productName;
    const productId = req.body.productId;

    req.session.cart = (req.session.cart || []).filter(item =>
        productId
            ? String(item.id) !== String(productId)
            : item.name !== productName
    );

    res.redirect("/cart");
};

const increaseQuantity = (req, res) => {
    const productName = req.body.productName;
    const productId = req.body.productId;

    const item = (req.session.cart || []).find(item =>
        productId
            ? String(item.id) === String(productId)
            : item.name === productName
    );

    if (item) item.quantity++;

    res.redirect("/cart");
};

const decreaseQuantity = (req, res) => {
    const productName = req.body.productName;
    const productId = req.body.productId;

    const item = (req.session.cart || []).find(item =>
        productId
            ? String(item.id) === String(productId)
            : item.name === productName
    );

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            req.session.cart = req.session.cart.filter(cartItem =>
                productId
                    ? String(cartItem.id) !== String(productId)
                    : cartItem.name !== productName
            );
        }
    }

    res.redirect("/cart");
};

module.exports = {
    showCart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
};
