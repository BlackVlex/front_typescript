import { Outlet } from "react-router";
import Navigation from "../components/Navigation";

function MainLayout() {
  return (
    <div className="app">
      <header className="main-header">
        <div className="header-top">
          <h1>Каталог товаров</h1>
        </div>
        <Navigation />
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="main-footer">
        <p>Каталог товаров &bull; React + TypeScript + React Router</p>
      </footer>
    </div>
  );
}

export default MainLayout;
