import { Router } from "express";
import {
  ALLOWED_CATEGORIES,
  generateNextId,
  products,
} from "../data/products.js";

const router = Router();

function parsePositiveId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

// GET /api/products/stats (registered before /:id)
router.get("/stats", (req, res) => {
  const total = products.length;
  const available = products.filter((product) => product.inStock).length;
  const unavailable = total - available;
  const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

  res.status(200).json({
    total,
    available,
    unavailable,
    totalPrice,
  });
});

// GET /api/products?category=...&inStock=true|false
router.get("/", (req, res) => {
  const { category, inStock } = req.query;

  let filteredProducts = products;

  if (category !== undefined) {
    if (
      typeof category !== "string" ||
      !ALLOWED_CATEGORIES.includes(category)
    ) {
      return res.status(400).json({
        error:
          "Недопустимая категория. Допустимые значения: computers, phones, accessories",
      });
    }
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );
  }

  if (inStock !== undefined) {
    if (inStock !== "true" && inStock !== "false") {
      return res.status(400).json({
        error: "Параметр inStock должен иметь значение true или false",
      });
    }
    const expectedInStock = inStock === "true";
    filteredProducts = filteredProducts.filter(
      (product) => product.inStock === expectedInStock
    );
  }

  res.status(200).json(filteredProducts);
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      error: "Некорректный идентификатор товара",
    });
  }

  const product = products.find((item) => item.id === id);
  if (!product) {
    return res.status(404).json({
      error: "Товар не найден",
    });
  }

  res.status(200).json(product);
});

// POST /api/products
router.post("/", (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      error: "Тело запроса должно быть JSON-объектом",
    });
  }

  const { name, price, category, inStock, description } = req.body;

  if (typeof name !== "string" || name.trim().length < 3) {
    return res.status(400).json({
      error: "Название должно быть строкой длиной не менее 3 символов",
    });
  }

  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({
      error: "Цена должна быть положительным числом больше 0",
    });
  }

  if (typeof category !== "string" || !ALLOWED_CATEGORIES.includes(category)) {
    return res.status(400).json({
      error:
        "Недопустимая категория. Допустимые значения: computers, phones, accessories",
    });
  }

  if (typeof inStock !== "boolean") {
    return res.status(400).json({
      error: "Поле inStock должно иметь логический тип boolean",
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      error: "Поле description должно быть строкой",
    });
  }

  const trimmedDescription =
    typeof description === "string" ? description.trim() : "";

  const newProduct = {
    id: generateNextId(),
    name: name.trim(),
    price,
    category,
    inStock,
    ...(trimmedDescription ? { description: trimmedDescription } : {}),
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

// PATCH /api/products/:id
router.patch("/:id", (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      error: "Некорректный идентификатор товара",
    });
  }

  const product = products.find((item) => item.id === id);
  if (!product) {
    return res.status(404).json({
      error: "Товар не найден",
    });
  }

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      error: "Тело запроса должно быть JSON-объектом",
    });
  }

  const hasPrice = Object.prototype.hasOwnProperty.call(req.body, "price");
  const hasInStock = Object.prototype.hasOwnProperty.call(req.body, "inStock");

  if (!hasPrice && !hasInStock) {
    return res.status(400).json({
      error:
        "Передайте хотя бы одно допустимое поле для изменения: price или inStock",
    });
  }

  if (hasPrice) {
    const { price } = req.body;
    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
      return res.status(400).json({
        error: "Цена должна быть положительным числом больше 0",
      });
    }
  }

  if (hasInStock && typeof req.body.inStock !== "boolean") {
    return res.status(400).json({
      error: "Поле inStock должно иметь логический тип boolean",
    });
  }

  if (hasPrice) {
    product.price = req.body.price;
  }

  if (hasInStock) {
    product.inStock = req.body.inStock;
  }

  res.status(200).json(product);
});

// DELETE /api/products/:id
router.delete("/:id", (req, res) => {
  const id = parsePositiveId(req.params.id);
  if (id === null) {
    return res.status(400).json({
      error: "Некорректный идентификатор товара",
    });
  }

  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({
      error: "Товар не найден",
    });
  }

  products.splice(index, 1);

  res.status(204).send();
});

export default router;
