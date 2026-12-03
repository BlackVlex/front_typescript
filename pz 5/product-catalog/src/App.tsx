import { useState } from "react";
import "./App.css";
import type { Product } from "./types/Product";
import ProductCard from "./components/ProductCard";

// Массив товаров (минимум 5, один без наличия)
const products: Product[] = [
  {
    id: 1,
    name: "Ноутбук",
    price: 85000,
    category: "computers",
    inStock: true,
  },
  {
    id: 2,
    name: "Смартфон",
    price: 45000,
    category: "phones",
    inStock: true,
  },
  {
    id: 3,
    name: "Планшет",
    price: 35000,
    category: "tablets",
    inStock: false, // Нет в наличии
  },
  {
    id: 4,
    name: "Монитор",
    price: 25000,
    category: "monitors",
    inStock: true,
  },
  {
    id: 5,
    name: "Клавиатура",
    price: 5000,
    category: "accessories",
    inStock: true,
  },
];

function App() {
  // Состояние счетчика товаров в корзине
  const [cartCount, setCartCount] = useState(0);
  
  // Состояние фильтра
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  // Обработчик добавления товара в корзину
  function handleAddToCart(product: Product) {
    setCartCount((count) => count + 1);
    console.log("Добавлен товар:", product.name);
  }

  // Фильтрация товаров
  const visibleProducts = showOnlyAvailable
    ? products.filter((product) => product.inStock)
    : products;

  return (
    <div className="app">
      <h1>Каталог товаров</h1>
      
      {/* Счетчик корзины */}
      <p className="cart-count">Товаров в корзине: {cartCount}</p>
      
      {/* Фильтр */}
      <label className="filter-label">
        <input
          type="checkbox"
          checked={showOnlyAvailable}
          onChange={(event) => setShowOnlyAvailable(event.target.checked)}
        />
        Только товары в наличии
      </label>

      {/* Список товаров или сообщение об отсутствии */}
      {visibleProducts.length === 0 ? (
        <p className="empty-message">Товары по выбранному условию не найдены</p>
      ) : (
        <div className="products-grid">
          {/* 
            Зачем React требуется свойство key при выводе списка?
            Key помогает React идентифицировать, какие элементы изменились, 
            были добавлены или удалены. Это необходимо для эффективного 
            обновления DOM и оптимизации производительности.
          */}
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;