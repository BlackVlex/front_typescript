import { Link } from "react-router";
import type { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
  onRemove: (id: number) => void;
  onToggleAvailability: (id: number) => void;
}

function ProductCard({
  product,
  onRemove,
  onToggleAvailability,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      <p>Категория: {product.category}</p>
      <p>Цена: {product.price} руб.</p>

      {product.description && (
        <p className="product-card__description">{product.description}</p>
      )}

      <p className={product.inStock ? "status--available" : "status--empty"}>
        {product.inStock ? "В наличии" : "Нет в наличии"}
      </p>

      <div className="product-card__actions">
        <Link to={`/products/${product.id}`} className="btn-details">
          Подробнее
        </Link>
        <button
          type="button"
          className="btn-toggle"
          onClick={() => onToggleAvailability(product.id)}
        >
          Изменить наличие
        </button>
        <button
          type="button"
          className="btn-remove"
          onClick={() => onRemove(product.id)}
        >
          Удалить
        </button>
      </div>
    </article>
  );
}

export default ProductCard;