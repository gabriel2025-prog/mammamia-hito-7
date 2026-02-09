const Header = () => {
  return (
    <header
      className="text-white text-center d-flex flex-column justify-content-center"
      style={{
        height: '300px',
        background: `
          linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
          url('/src/assets/header.jpg') center/cover
        `
      }}
    >
      <h1>¡Pizzería Mamma Mía!</h1>
      <p>¡Las mejores pizzas artesanales directo a tu mesa!</p>
    </header>
  )
}

export default Header