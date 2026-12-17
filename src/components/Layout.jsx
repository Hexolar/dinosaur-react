function Layout({ title, subtitle, image, children }) {
    return (
      <>
        <header
          className="hero"
          style={image ? { '--hero-image': `url(${image})` } : undefined}
        >
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </header>
  
        <main className="container">{children}</main>
  
        <footer className="footer">Dinozauru projekts · Laravel + React</footer>
      </>
    )
  }
  
  export default Layout