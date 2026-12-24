const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");

// Display shopping cart
router.get("/", cartController.showCart);

// Add product to cart
router.post("/add", cartController.addToCart);

router.post("/remove", cartController.removeFromCart);
router.post("/increase", cartController.increaseQuantity);
router.post("/decrease", cartController.decreaseQuantity);
module.exports = router;