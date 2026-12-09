import NavBar from './NavBar'

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        <div className="logo">

          <img
            src="/images/logo.png"
            alt="Logo de Tecnología con Sentido"
            className="logo-imagen"
          />

          <div className="logo-texto">
            <h1>Tecnología <span>con Sentido</span></h1>
            <p>Formación docente con propósito</p>
          </div>

        </div>

        <NavBar />

      </div>
    </header>
  )
}

export default Header