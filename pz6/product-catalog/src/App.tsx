import { useState } from "react";
import "./App.css";
import type { Product } from "./types/Product";
import ProductList from "./components/ProductList";

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Ноутбук",
    price: 85000,
    category: "computers",
    inStock: true,
  },
  {
    id: 2,
    name: "Монитор",
    price: 32000,
    category: "computers",
    inStock: true,
  },
  {
    id: 3,
    name: "Смартфон",
    price: 65000,
    category: "phones",
    inStock: false,
  },
];

function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  function addProduct() {
    const newProduct: Product = {
      id: Date.now(),
      name: "Новый товар",
      price: 10000,
      category: "accessories",
      inStock: true,
    };

    setProducts((prev) => [...prev, newProduct]);
  }

  function removeProduct(id: number) {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  }

  function toggleAvailability(id: number) {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              inStock: !product.inStock,
            }
          : product
      )
    );
  }

  function removeUnavailable() {
    setProducts((prev) => prev.filter((product) => product.inStock));
  }

  const totalCount = products.length;
  const availableCount = products.filter((product) => product.inStock).length;
  const unavailableCount = totalCount - availableCount;

  const totalPrice = products.reduce(
    (sum, product) => sum + product.price,
    0
  );
  const availablePrice = products
    .filter((product) => product.inStock)
    .reduce((sum, product) => sum + product.price, 0);

  const visibleProducts = showOnlyAvailable
    ? products.filter((product) => product.inStock)
    : products;

  return (
    <div className="app">
      <h1>Каталог товаров</h1>

      <div className="catalog-stats">
        <p>Всего товаров: {totalCount}</p>
        <p>В наличии: {availableCount}</p>
        <p>Нет в наличии: {unavailableCount}</p>
        <p>Общая стоимость товаров: {totalPrice} руб.</p>
        <p>Стоимость товаров в наличии: {availablePrice} руб.</p>
      </div>

      <div className="catalog-controls">
        <button type="button" className="btn-add" onClick={addProduct}>
          Добавить товар
        </button>

        <button
          type="button"
          className="btn-clear-unavailable"
          onClick={removeUnavailable}
          disabled={unavailableCount === 0}
        >
          Удалить отсутствующие товары
        </button>

        <label className="filter-label">
          <input
            type="checkbox"
            checked={showOnlyAvailable}
            onChange={(event) => setShowOnlyAvailable(event.target.checked)}
          />
          Только товары в наличии
        </label>
      </div>

      {products.length === 0 ? (
        <p className="empty-message">Каталог пуст</p>
      ) : visibleProducts.length === 0 ? (
        <p className="empty-message">
          Товары по выбранному условию не найдены
        </p>
      ) : (
        <ProductList
          products={visibleProducts}
          onRemove={removeProduct}
          onToggleAvailability={toggleAvailability}
        />
      )}
    </div>
  );
}

export default App;