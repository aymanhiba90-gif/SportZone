
require("dotenv").config();
const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const path = require("path");
const session = require("express-session");

const app = express();

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Layout configuration
app.use(expressLayouts);
app.set("layout", "layout");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session configuration
app.use(session({
    secret: "sportzone-secret-key",
    resave: false,
    saveUninitialized: true
}));

app.use((req, res, next) => {
    const cart = req.session.cart || [];

    res.locals.cartCount = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    next();
});

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Homepage route
const homeRoutes = require("./routes/homeRoutes");
app.use("/", homeRoutes);

const productRoutes = require("./routes/productRoutes");
app.use("/products", productRoutes);

const cartRoutes = require("./routes/cartRoutes");
app.use("/cart", cartRoutes);

const contactRoutes = require("./routes/contactRoutes");
app.use("/contact", contactRoutes);

const aboutRoutes = require("./routes/aboutRoutes");
app.use("/about", aboutRoutes);

const checkoutRoutes = require("./routes/checkoutRoutes");
const channel3Routes = require("./routes/channel3Routes");

app.use("/checkout", checkoutRoutes);

const orderRoutes = require("./routes/orderRoutes");
app.use("/orders", orderRoutes);
app.get("/test-orders", (req, res) => {
    res.send("TEST ORDERS WORKING!");
});

console.log("Order routes loaded!");

app.use("/api/channel3", channel3Routes);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`SportZone is running on port ${PORT}`);
});



