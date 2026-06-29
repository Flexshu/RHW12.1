import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import Quests from './pages/Quests.jsx'
import QuestDetails from './pages/QuestDetails.jsx'
import Places from './pages/Places.jsx'
import PlacesIndex from './pages/places/PlacesIndex.jsx'
import History from './pages/places/History.jsx'
import Food from './pages/places/Food.jsx'
import Nature from './pages/places/Nature.jsx'
import About from './pages/About.jsx'
import Start from './pages/Start.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="quests" element={<Quests />} />
        <Route path="quests/:id" element={<QuestDetails />} />
        <Route path="places" element={<Places />}>
          <Route index element={<PlacesIndex />} />
          <Route path="history" element={<History />} />
          <Route path="food" element={<Food />} />
          <Route path="nature" element={<Nature />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="start" element={<Start />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App