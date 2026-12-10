import type { Product } from "../types/Product";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  onRemove: (id: number) => void;
  onToggleAvailability: (id: number) => void;
}

function ProductList({
  products,
  onRemove,
  onToggleAvailability,
}: ProductListProps) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onRemove={onRemove}
          onToggleAvailability={onToggleAvailability}
        />
      ))}
    </div>
  );
}

export default ProductList;
