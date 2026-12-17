import { Link } from 'react-router-dom'
import './DinoCard.css'

function DinoCard({ dinosaur }) {
  return (
    <Link to={`/dinosaurs/${dinosaur.id}`} className="card">
      <div className="card-image">
        {dinosaur.image_url ? (
          <>
            <div
              className="card-image-bg"
              style={{ backgroundImage: `url(${dinosaur.image_url})` }}
            />
            <img src={dinosaur.image_url} alt={dinosaur.name} />
          </>
        ) : (
          <div className="card-placeholder">🦖</div>
        )}
        <span className="badge" data-period={dinosaur.period}>
          {dinosaur.period}
        </span>
      </div>

      <div className="card-body">
        <h2>{dinosaur.name}</h2>
        <p className="card-diet">{dinosaur.diet}</p>
        <p className="card-text">{dinosaur.description}</p>
      </div>
    </Link>
  )
}

export default DinoCard