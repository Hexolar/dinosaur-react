import { useEffect, useState } from 'react'
import DinoCard from '../components/DinoCard'
import Layout from '../components/Layout'

const PERIODS = ['Visi', 'Triass', 'Jura', 'Krīts']

function HomePage() {
  const [dinosaurs, setDinosaurs] = useState([])
  const [period, setPeriod] = useState('Visi')
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/dinosaurs`)
      .then((response) => {
        if (!response.ok) throw new Error()
        return response.json()
      })
      .then((data) => setDinosaurs(data))
      .catch(() => setError('Neizdevās ielādēt datus.'))
  }, [])

  const visible = dinosaurs.filter(
    (dinosaur) => period === 'Visi' || dinosaur.period === period
  )

  return (
    <Layout
      title="Dinozauru enciklopēdija"
      subtitle="Iepazīsti dinozaurus no triasa, juras un krīta perioda."
    >
      <div className="filters">
        {PERIODS.map((name) => (
          <button
            key={name}
            className={name === period ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setPeriod(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {error && <p className="message">{error}</p>}

      <div className="grid">
        {visible.map((dinosaur) => (
          <DinoCard key={dinosaur.id} dinosaur={dinosaur} />
        ))}
      </div>
    </Layout>
  )
}

export default HomePage