import './DinoCard.css'

function DinoCard({ dinosaur }) {
  return (
    <article className="card">
      <div className="card-image">
        {dinosaur.image_url ? (
          <>
            {/* Izplūdis fons no tā paša attēla */}
            <div
              className="card-image-bg"
              style={{ backgroundImage: `url(${dinosaur.image_url})` }}
            />
            {/* Pats attēls, redzams pilnībā */}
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
    </article>
  )
}

export default DinoCard