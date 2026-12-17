import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Layout from '../components/Layout'
import './DinosaurPage.css'

function DinosaurPage() {
  const { id } = useParams() // numurs no adreses /dinosaurs/:id
  const [dinosaur, setDinosaur] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/dinosaurs/${id}`, {
      headers: { Accept: 'application/json' },
    })
      .then((response) => {
        if (!response.ok) throw new Error()
        return response.json()
      })
      .then((data) => setDinosaur(data))
      .catch(() => setError(true))
  }, [id])

  if (error) {
    return (
      <Layout title="Dinozaurs nav atrasts">
        <Link to="/" className="back-link">← Atpakaļ uz sarakstu</Link>
      </Layout>
    )
  }

  if (!dinosaur) {
    return <Layout title="Ielādē..." />
  }

  return (
    <Layout title={dinosaur.name} image={dinosaur.image_url}>
      <Link to="/" className="back-link">← Atpakaļ uz sarakstu</Link>

      <div className="detail">
        <div className="detail-image">
          {dinosaur.image_url ? (
            <img src={dinosaur.image_url} alt={dinosaur.name} />
          ) : (
            <div className="detail-placeholder">🦖</div>
          )}
        </div>

        <div className="detail-info">
          <div className="tags">
            <span className="tag" data-period={dinosaur.period}>
              {dinosaur.period}
            </span>
            <span className="tag tag-diet">{dinosaur.diet}</span>
          </div>

          <h2>Par dinozauru</h2>
          <p>{dinosaur.description}</p>
        </div>
      </div>
    </Layout>
  )
}

export default DinosaurPage