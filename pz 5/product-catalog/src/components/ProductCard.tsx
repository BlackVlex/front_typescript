import type { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      <p>Категория: {product.category}</p>
      <p>Цена: {product.price} руб.</p>
      
      {/* Условный рендеринг наличия */}
      <p className={product.inStock ? "status--available" : "status--empty"}>
        {product.inStock ? "В наличии" : "Нет в наличии"}
      </p>
      
      {/* Кнопка с блокировкой для отсутствующих товаров */}
      <button
        onClick={() => onAddToCart(product)}
        disabled={!product.inStock}
      >
        {product.inStock ? "Добавить в корзину" : "Нет в наличии"}
      </button>
    </article>
  );
}

export default ProductCard;