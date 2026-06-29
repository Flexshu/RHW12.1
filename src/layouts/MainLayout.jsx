import { NavLink, Outlet } from 'react-router-dom'

function MainLayout() {
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">CityQuest Navigator</div>
        <nav className="nav">
          <NavLink to="/" className={linkClass} end>
            Головна
          </NavLink>
          <NavLink to="/quests" className={linkClass}>
            Квести
          </NavLink>
          <NavLink to="/places" className={linkClass}>
            Локації
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            Про застосунок
          </NavLink>
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">CityQuest Navigator &copy; 2026</footer>
    </div>
  )
}

export default MainLayout