

const db = require("../database/db");

const showOrders = (req, res) => {
    const orders = db.prepare(`
        SELECT * FROM orders
        ORDER BY created_at DESC
    `).all();

    const getItems = db.prepare(`
        SELECT * FROM order_items
        WHERE order_id = ?
    `);

    const ordersWithItems = orders.map(order => ({
        ...order,
        items: getItems.all(order.id)
    }));

    res.render("orders", {
        title: "SportZone - Order History",
        orders: ordersWithItems
    });
};

module.exports = {
    showOrders
};

