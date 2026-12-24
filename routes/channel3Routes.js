
const express = require("express");
const router = express.Router();

const channel3Controller = require("../controllers/channel3Controller");

// Show all products
router.get("/all", channel3Controller.showAllProducts);

// Show individual product details
router.get("/product/:id", channel3Controller.showProductDetails);

// Show individual categories
router.get("/:category", channel3Controller.showProducts);

module.exports = router;


