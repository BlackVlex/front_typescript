import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import productsRouter from "./routes/products.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDistPath = path.resolve(__dirname, "../frontend/dist");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({ message: "Product Catalog API" });
});

app.use("/api/products", productsRouter);

app.use("/api", (req, res) => {
  res.status(404).json({
    error: "Маршрут не найден",
  });
});

if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));

  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) {
      return next();
    }
    res.sendFile(path.join(frontendDistPath, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.send("Product Catalog API");
  });
}

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Некорректный JSON в теле запроса",
    });
  }

  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).json({
    error: "Внутренняя ошибка сервера",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
