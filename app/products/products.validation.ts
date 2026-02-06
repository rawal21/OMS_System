import { body } from "express-validator";

export const createProduct = [
  body("name")
    .notEmpty()
    .withMessage("Product name is required")
    .isString()
    .withMessage("Product name must be a string"),
  body("baseUnit")
    .notEmpty()
    .withMessage("Base unit is required")
    .isIn(["KG", "GM", "LT", "ML", "PCS"])
    .withMessage("Invalid unit"),
  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number"),
  body("initialStock")
    .notEmpty()
    .withMessage("Initial stock is required")
    .isFloat({ min: 0 })
    .withMessage("Initial stock must be a non-negative number"),
];

export const updateStock = [
  body("stock")
    .notEmpty()
    .withMessage("Stock value is required")
    .isFloat({ min: 0 })
    .withMessage("Stock must be a non-negative number"),
];
