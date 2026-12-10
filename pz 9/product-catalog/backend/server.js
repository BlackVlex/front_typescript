import express from "express";
import productsRouter from "./routes/products.routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Product Catalog API");
});

app.use("/api/products", productsRouter);

app.use("/api", (req, res) => {
  res.status(404).json({
    error: "Маршрут не найден",
  });
});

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
