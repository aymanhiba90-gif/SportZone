
const express = require("express");
const router = express.Router();

const checkoutController = require("../controllers/checkoutController");

// Display checkout page
router.get("/", checkoutController.showCheckout);

// Submit customer order
router.post("/", checkoutController.placeOrder);

module.exports = router;
