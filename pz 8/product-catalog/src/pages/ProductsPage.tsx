import { Link, useSearchParams } from "react-router";
import type { Product } from "../types/Product";
import ProductList from "../components/ProductList";

interface ProductsPageProps {
  products: Product[];
  onRemove: (id: number) => void;
  onToggleAvailability: (id: number) => void;
  onRemoveUnavailable: () => void;
}

type SortOption = "" | "price-asc" | "price-desc" | "name";

function isSortOption(value: string): value is SortOption {
  return (
    value === "" ||
    value === "price-asc" ||
    value === "price-desc" ||
    value === "name"
  );
}

function ProductsPage({
  products,
  onRemove,
  onToggleAvailability,
  onRemoveUnavailable,
}: ProductsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const stock = searchParams.get("stock");
  const showOnlyAvailable = stock === "available";

  const rawSort = searchParams.get("sort") ?? "";
  const sort: SortOption = isSortOption(rawSort) ? rawSort : "";

  function handleFilterChange(checked: boolean) {
    const nextParams = new URLSearchParams(searchParams);
    if (checked) {
      nextParams.set("stock", "available");
    } else {
      nextParams.delete("stock");
    }
    setSearchParams(nextParams);
  }

  function handleSortChange(value: string) {
    if (!isSortOption(value)) {
      return;
    }
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set("sort", value);
    } else {
      nextParams.delete("sort");
    }
    setSearchParams(nextParams);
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

  const filteredProducts = showOnlyAvailable
    ? products.filter((product) => product.inStock)
    : products;

  const visibleProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "price-asc") {
      return a.price - b.price;
    }
    if (sort === "price-desc") {
      return b.price - a.price;
    }
    if (sort === "name") {
      return a.name.localeCompare(b.name, "ru");
    }
    return 0;
  });

  return (
    <section className="page-section">
      <h2>Список товаров</h2>

      <div className="catalog-stats">
        <p>Всего товаров: {totalCount}</p>
        <p>В наличии: {availableCount}</p>
        <p>Нет в наличии: {unavailableCount}</p>
        <p>Общая стоимость товаров: {totalPrice} руб.</p>
        <p>Стоимость товаров в наличии: {availablePrice} руб.</p>
      </div>

      <div className="catalog-controls">
        <Link to="/products/add" className="btn-primary-link">
          Добавить товар
        </Link>

        <button
          type="button"
          className="btn-clear-unavailable"
          onClick={onRemoveUnavailable}
          disabled={unavailableCount === 0}
        >
          Удалить отсутствующие товары
        </button>

        <div className="catalog-filters">
          <label className="sort-label">
            Сортировка:
            <select
              value={sort}
              onChange={(event) => handleSortChange(event.target.value)}
            >
              <option value="">По умолчанию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </label>

          <label className="filter-label">
            <input
              type="checkbox"
              checked={showOnlyAvailable}
              onChange={(event) => handleFilterChange(event.target.checked)}
            />
            Только товары в наличии
          </label>
        </div>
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
          onRemove={onRemove}
          onToggleAvailability={onToggleAvailability}
        />
      )}
    </section>
  );
}

export default ProductsPage;
