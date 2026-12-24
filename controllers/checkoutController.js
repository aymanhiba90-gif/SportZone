
const showCheckout = (req, res) => {
    res.render("checkout", {
        title: "SportZone - Checkout"
    });
};

const placeOrder = (req, res) => {
    const { name, email, phone, address } = req.body;

    // Generate a unique order number
    const orderNumber =
        "SZ-" + Date.now().toString().slice(-8);

    console.log("New Order Received:");
    console.log("Order Number:", orderNumber);
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Address:", address);

    // Clear the shopping cart
    req.session.cart = [];

    // Display the confirmation page
    res.render("orderSuccess", {
        title: "SportZone - Order Confirmed",
        orderNumber: orderNumber
    });
};

module.exports = {
    showCheckout,
    placeOrder
};
