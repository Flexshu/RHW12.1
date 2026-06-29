import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="page hero">
      <h1>Відкрий своє місто по-новому</h1>
      <p>
        CityQuest Navigator допоможе обрати квест, дізнатися деталі маршруту
        та вирушити на пригоду прямо зараз.
      </p>
      <Link to="/quests" className="btn btn-primary">
        Переглянути квести
      </Link>
    </section>
  )
}

export default Home