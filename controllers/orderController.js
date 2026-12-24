
const db = require("../database/db");

const showOrders = (req, res) => {
    const orders = db.prepare(`
        SELECT * FROM orders
        ORDER BY created_at DESC
    `).all();

    res.render("orders", {
        title: "SportZone - Order History",
        orders
    });
};

module.exports = {
    showOrders
};
