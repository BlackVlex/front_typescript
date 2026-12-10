import { Link } from "react-router";
import type { Product } from "../types/Product";

interface HomePageProps {
  products: Product[];
}

function HomePage({ products }: HomePageProps) {
  const totalCount = products.length;
  const availableCount = products.filter((product) => product.inStock).length;
  const unavailableCount = totalCount - availableCount;

  const totalPrice = products.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <section className="page-section home-page">
      <div className="home-hero">
        <h2>Добро пожаловать в «Каталог товаров»</h2>
        <p className="home-description">
          Учебное SPA-приложение на React и TypeScript для управления списком
          товаров, фильтрации по наличию, сортировки, просмотра детальных
          карточек и добавления новых позиций.
        </p>

        <div className="home-actions">
          <Link to="/products" className="btn-primary-link">
            Перейти в каталог
          </Link>
          <Link to="/products/add" className="btn-secondary-link">
            Добавить товар
          </Link>
        </div>
      </div>

      <div className="catalog-stats">
        <p>Всего товаров: {totalCount}</p>
        <p>В наличии: {availableCount}</p>
        <p>Нет в наличии: {unavailableCount}</p>
        <p>Общая стоимость: {totalPrice} руб.</p>
      </div>
    </section>
  );
}

export default HomePage;
