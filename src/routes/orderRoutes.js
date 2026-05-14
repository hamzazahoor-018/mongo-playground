const express = require("express");

const orderController = require("../controllers/orderController");

const router = express.Router();

router.post("/", orderController.createOrder);
router.get("/", orderController.getOrders);
router.get("/populated", orderController.getPopulatedOrders);
router.get("/:id/populated", orderController.getPopulatedOrderById);

module.exports = router;