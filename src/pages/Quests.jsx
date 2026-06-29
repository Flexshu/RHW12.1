import { Link } from 'react-router-dom'
import quests from '../data/quests.js'

function Quests() {
  return (
    <section className="page">
      <h1>Список квестів</h1>
      <div className="card-grid">
        {quests.map((quest) => (
          <Link to={`/quests/${quest.id}`} key={quest.id} className="card">
            <h3>{quest.title}</h3>
            <span className="badge">{quest.level}</span>
            <p className="muted">{quest.duration}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Quests