import { useState } from "react";
import type { Product, ProductCategory } from "../types/Product";

interface ProductFormProps {
  onAddProduct: (product: Product) => void;
}

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "computers", label: "Компьютеры" },
  { value: "phones", label: "Смартфоны" },
  { value: "accessories", label: "Аксессуары" },
];

function isProductCategory(value: string): value is ProductCategory {
  return value === "computers" || value === "phones" || value === "accessories";
}

function validateProductFields(nameValue: string, priceValue: string): string {
  const trimmedName = nameValue.trim();
  if (trimmedName.length === 0) {
    return "Введите название товара";
  }
  if (trimmedName.length < 3) {
    return "Название товара должно содержать минимум 3 символа";
  }

  if (priceValue.trim() === "") {
    return "Введите цену товара";
  }
  const numericPrice = Number(priceValue);
  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return "Цена должна быть больше 0";
  }

  return "";
}

function ProductForm({ onAddProduct }: ProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<ProductCategory>("computers");
  const [inStock, setInStock] = useState(true);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const trimmedName = name.trim();
  const numericPrice = Number(price);
  const isFormValid =
    trimmedName.length >= 3 &&
    price.trim() !== "" &&
    !Number.isNaN(numericPrice) &&
    numericPrice > 0;

  function resetForm() {
    setName("");
    setPrice("");
    setCategory("computers");
    setInStock(true);
    setDescription("");
    setError("");
  }

  function handleNameChange(value: string) {
    setName(value);
    if (value.length === 0) {
      setError("");
      return;
    }
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      setError("Название не может состоять только из пробелов");
    } else if (trimmed.length < 3) {
      setError("Название товара должно содержать минимум 3 символа");
    } else if (price.trim() !== "" && (Number.isNaN(Number(price)) || Number(price) <= 0)) {
      setError("Цена должна быть больше 0");
    } else {
      setError("");
    }
  }

  function handlePriceChange(value: string) {
    setPrice(value);
    if (value.trim() === "") {
      if (name.trim().length > 0 && name.trim().length < 3) {
        setError("Название товара должно содержать минимум 3 символа");
      } else {
        setError("");
      }
      return;
    }
    const parsed = Number(value);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setError("Цена должна быть больше 0");
    } else if (name.length > 0 && name.trim().length < 3) {
      setError("Название товара должно содержать минимум 3 символа");
    } else {
      setError("");
    }
  }

  function handleCategoryChange(value: string) {
    if (isProductCategory(value)) {
      setCategory(value);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateProductFields(name, price);
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmedDescription = description.trim();
    const newProduct: Product = {
      id: Date.now(),
      name: trimmedName,
      price: numericPrice,
      category,
      inStock,
      ...(trimmedDescription ? { description: trimmedDescription } : {}),
    };

    onAddProduct(newProduct);
    resetForm();
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      <h2>Добавить товар</h2>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="product-name">Название товара</label>
          <input
            id="product-name"
            type="text"
            maxLength={50}
            placeholder="Например: Беспроводная мышь"
            value={name}
            onChange={(event) => handleNameChange(event.target.value)}
          />
          <span className="char-counter">Символов: {name.length} / 50</span>
        </div>

        <div className="form-field">
          <label htmlFor="product-price">Цена (руб.)</label>
          <input
            id="product-price"
            type="number"
            min="1"
            placeholder="Например: 3500"
            value={price}
            onChange={(event) => handlePriceChange(event.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="product-category">Категория</label>
          <select
            id="product-category"
            value={category}
            onChange={(event) => handleCategoryChange(event.target.value)}
          >
            {CATEGORIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field form-field--checkbox">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(event) => setInStock(event.target.checked)}
            />
            В наличии
          </label>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="product-description">
          Описание товара (необязательно)
        </label>
        <textarea
          id="product-description"
          rows={2}
          placeholder="Краткое описание характеристик товара"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="btn-add" disabled={!isFormValid}>
          Добавить товар
        </button>
        <button type="button" className="btn-reset" onClick={resetForm}>
          Очистить форму
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
