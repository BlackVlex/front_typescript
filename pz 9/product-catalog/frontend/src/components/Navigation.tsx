import { NavLink } from "react-router";

function Navigation() {
  return (
    <nav className="main-nav" aria-label="Основная навигация">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        Главная
      </NavLink>
      <NavLink
        to="/products"
        end
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        Каталог товаров
      </NavLink>
      <NavLink
        to="/products/add"
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        Добавить товар
      </NavLink>
    </nav>
  );
}

export default Navigation;
