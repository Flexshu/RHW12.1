import { useParams, useNavigate } from 'react-router-dom'
import quests from '../data/quests.js'

function QuestDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const quest = quests.find((item) => item.id === id)

  if (!quest) {
    return (
      <section className="page">
        <h1>Квест не знайдено</h1>
        <button className="btn" onClick={() => navigate('/quests')}>
          До списку квестів
        </button>
      </section>
    )
  }

  return (
    <section className="page">
      <h1>{quest.title}</h1>
      <span className="badge">{quest.level}</span>
      <p className="muted">Тривалість: {quest.duration}</p>
      <p>{quest.description}</p>
      <div className="actions">
        <button className="btn" onClick={() => navigate(-1)}>
          Назад
        </button>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/start', { state: { quest } })}
        >
          Розпочати квест
        </button>
      </div>
    </section>
  )
}

export default QuestDetails