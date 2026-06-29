import { NavLink, Outlet } from 'react-router-dom'

function Places() {
  const linkClass = ({ isActive }) => (isActive ? 'subnav-link active' : 'subnav-link')

  return (
    <section className="page">
      <h1>Локації</h1>
      <nav className="subnav">
        <NavLink to="history" className={linkClass}>
          Історія
        </NavLink>
        <NavLink to="food" className={linkClass}>
          Їжа
        </NavLink>
        <NavLink to="nature" className={linkClass}>
          Природа
        </NavLink>
      </nav>
      <div className="subcontent">
        <Outlet />
      </div>
    </section>
  )
}

export default Places