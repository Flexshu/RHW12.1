import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page not-found">
      <h1>404</h1>
      <p>Такого маршруту не існує.</p>
      <Link to="/" className="btn btn-primary">
        На головну
      </Link>
    </section>
  )
}

export default NotFound