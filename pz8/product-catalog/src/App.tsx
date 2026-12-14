import { useState } from "react";
import { Route, Routes } from "react-router";
import "./App.css";
import type { Product } from "./types/Product";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import AddProductPage from "./pages/AddProductPage";
import NotFoundPage from "./pages/NotFoundPage";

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

  function addProduct(product: Product) {
    setProducts((prev) => [...prev, product]);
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

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage products={products} />} />
        <Route
          path="/products"
          element={
            <ProductsPage
              products={products}
              onRemove={removeProduct}
              onToggleAvailability={toggleAvailability}
              onRemoveUnavailable={removeUnavailable}
            />
          }
        />
        <Route
          path="/products/add"
          element={<AddProductPage onAddProduct={addProduct} />}
        />
        <Route
          path="/products/:id"
          element={<ProductDetailsPage products={products} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;