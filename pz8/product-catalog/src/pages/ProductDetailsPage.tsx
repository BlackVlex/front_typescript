import { Link, useParams } from "react-router";
import type { Product } from "../types/Product";

interface ProductDetailsPageProps {
  products: Product[];
}

function ProductDetailsPage({ products }: ProductDetailsPageProps) {
  const { id } = useParams();
  const productId = Number(id);

  if (!id || !Number.isInteger(productId) || productId <= 0) {
    return (
      <section className="page-section status-box">
        <h2>Некорректный идентификатор</h2>
        <p>Товар с указанным адресом не может быть найден.</p>
        <Link to="/products" className="btn-primary-link">
          Вернуться к каталогу
        </Link>
      </section>
    );
  }

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <section className="page-section status-box">
        <h2>Товар не найден</h2>
        <p>Товар №{productId} отсутствует в каталоге или был удалён.</p>
        <Link to="/products" className="btn-primary-link">
          Вернуться к каталогу
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="product-details">
        <div className="product-details__header">
          <h2>{product.name}</h2>
          <span
            className={product.inStock ? "status--available" : "status--empty"}
          >
            {product.inStock ? "В наличии" : "Нет в наличии"}
          </span>
        </div>

        <dl className="product-details__meta">
          <div>
            <dt>ID товара</dt>
            <dd>{product.id}</dd>
          </div>
          <div>
            <dt>Категория</dt>
            <dd>{product.category}</dd>
          </div>
          <div>
            <dt>Цена</dt>
            <dd>{product.price} руб.</dd>
          </div>
          <div>
            <dt>Статус</dt>
            <dd>{product.inStock ? "В наличии" : "Нет в наличии"}</dd>
          </div>
        </dl>

        {product.description && (
          <div className="product-details__description">
            <h3>Описание</h3>
            <p>{product.description}</p>
          </div>
        )}

        <div className="product-details__actions">
          <Link to="/products" className="btn-primary-link">
            Вернуться к каталогу
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
