const Footer = () => {

  return (
    <footer className="footer">

      <h2>Imperial Hotel</h2>

      <p className="estrellas">★ ★ ★ ★ ★</p>

      <p>Elegancia, confort y hospitalidad.</p>

      <p>Cochabamba, Bolivia</p>

      <small>
        © {new Date().getFullYear()} Imperial Hotel.
        Proyecto académico.
      </small>

    </footer>
  )
}

export default Footer