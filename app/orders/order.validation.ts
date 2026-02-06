import { body } from "express-validator";

export const createOrder = [
  body("items")
    .isArray({ min: 1 })
    .withMessage("Items must be an array with at least one item"),
  body("items.*.productId")
    .notEmpty()
    .withMessage("Product ID is required for each item")
    .isInt()
    .withMessage("Product ID must be an integer"),
  body("items.*.quantity")
    .notEmpty()
    .withMessage("Quantity is required")
    .isFloat({ min: 0.01 })
    .withMessage("Quantity must be greater than zero"),
  body("items.*.unit")
    .notEmpty()
    .withMessage("Unit is required")
    .isIn(["KG", "GM", "LT", "ML", "PCS"])
    .withMessage("Invalid unit"),
];

export const updateStatus = [
  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["PENDING", "APPROVED", "FULFILLED", "CANCELLED"])
    .withMessage("Invalid status"),
];
