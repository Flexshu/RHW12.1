import { useLocation, Link } from 'react-router-dom'

function Start() {
  const location = useLocation()
  const quest = location.state?.quest

  if (!quest) {
    return (
      <section className="page">
        <h1>Старт квесту</h1>
        <p className="muted">Спочатку оберіть квест зі списку.</p>
        <Link to="/quests" className="btn btn-primary">
          До списку квестів
        </Link>
      </section>
    )
  }

  return (
    <section className="page">
      <h1>Квест розпочато!</h1>
      <p>
        Ви вирушаєте на маршрут <strong>{quest.title}</strong>. Орієнтовна
        тривалість &mdash; {quest.duration}. Гарної пригоди!
      </p>
      <Link to="/quests" className="btn">
        До списку квестів
      </Link>
    </section>
  )
}

export default Start