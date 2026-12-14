import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="page-section status-box">
      <h2>Страница не найдена</h2>
      <p>Запрошенный адрес не существует в приложении.</p>
      <Link to="/" className="btn-primary-link">
        Вернуться на главную
      </Link>
    </section>
  );
}

export default NotFoundPage;
