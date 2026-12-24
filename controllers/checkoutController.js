
const db = require("../database/db");

const showCheckout = (req, res) => {
    res.render("checkout", {
        title: "SportZone - Checkout"
    });
};

const placeOrder = (req, res) => {
    const { name, email, phone, address } = req.body;
    const cart = req.session.cart || [];

    if (cart.length === 0) {
        return res.redirect("/cart");
    }

    const orderNumber =
        "SZ-" + Date.now().toString().slice(-8);

    const total = cart.reduce((sum, item) => {
        return sum + Number(item.price) * item.quantity;
    }, 0);

    try {
        const saveOrder = db.transaction(() => {
            const result = db.prepare(`
                INSERT INTO orders
                (order_number, name, email, phone, address, total)
                VALUES (?, ?, ?, ?, ?, ?)
            `).run(
                orderNumber,
                name,
                email,
                phone,
                address,
                total
            );

            const orderId = result.lastInsertRowid;

            const saveItem = db.prepare(`
                INSERT INTO order_items
                (order_id, product_id, product_name, quantity,
                 price, color, size, image)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `);

            for (const item of cart) {
                saveItem.run(
                    orderId,
                    item.productId || null,
                    item.name,
                    item.quantity,
                    Number(item.price),
                    item.color || "",
                    item.size || "",
                    item.image || ""
                );
            }
        });

        saveOrder();

        console.log("Order saved:", orderNumber);

        req.session.cart = [];

        res.render("orderSuccess", {
            title: "SportZone - Order Confirmed",
            orderNumber: orderNumber
        });

    } catch (error) {
        console.error("Order saving error:", error);
        res.status(500).send("Could not save your order. Please try again.");
    }
};

module.exports = {
    showCheckout,
    placeOrder
};
