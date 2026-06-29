# CityQuest Navigator

SPA-застосунок на React + Vite + react-router-dom для вибору міських квестів.

## Запуск

```
npm install
npm start
```

## Маршрути

- `/` — головна сторінка
- `/quests` — список квестів
- `/quests/:id` — деталі квесту (useParams)
- `/places` — локації (вкладені маршрути)
  - `/places/history`
  - `/places/food`
  - `/places/nature`
- `/about` — про застосунок
- `/start` — старт квесту (отримує дані через useNavigate state)
- `*` — сторінка 404