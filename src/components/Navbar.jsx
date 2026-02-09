// El segundo código del componente `Navbar` es una implementación más avanzada y orientada a una Single Page Application (SPA) utilizando `react-router-dom`:

// 	•	Navegación con `Link`: En lugar de botones, utiliza el componente `Link` de `react-router-dom`. Esto es crucial porque `Link` permite la navegación entre las diferentes rutas de la aplicación sin recargar la página, lo que es la base de una SPA. Cada `Link` tiene una propiedad `to` que especifica la ruta de destino.
// 	•	Estructura de Navegación de Bootstrap: Adopta una estructura más completa y responsiva de Bootstrap para la barra de navegación, incluyendo `navbar-expand-lg`, `navbar-collapse` y `navbar-nav`, lo que permite que la barra de navegación se adapte mejor a diferentes tamaños de pantalla y tenga un menú desplegable en dispositivos pequeños.
// 	•	Sin Lógica de Autenticación Explícita: Este fragmento no contiene la lógica condicional para `token` que se veía en el primer código. Asume que la visualización de `Login`, `Register` o `Profile` se maneja a través de la configuración de rutas y quizás por un contexto de autenticación global en la aplicación.
// 	•	Total del Carrito Enlazado: El botón del carrito (`🛒 Total: $0`) ahora es un `Link` que lleva a la ruta `/cart`, lo que lo integra directamente en el sistema de navegación de la aplicación. El total se muestra como `0`, lo que sugiere que este valor se obtendría dinámicamente de un estado global del carrito en una implementación completa.
// 	•	Marca Navegable: El título “🍕 Mamma Mia” también es un `Link` que lleva a la página de inicio (`/`), lo que es una práctica común para la marca de un sitio web.

// En resumen, el primer código es una maqueta estática de una barra de navegación, mientras que el segundo código es una barra de navegación funcional y dinámica diseñada para una aplicación de React que utiliza `react-router-dom` para la navegación, ofreciendo una experiencia de usuario más moderna y fluida.

import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const Navbar = () => {
  const { getTotal } = useContext(CartContext);
  const { token, logout } = useContext(UserContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
  <Link className="navbar-brand" to="/">
    🍕 Mamma Mia
  </Link>

  <div className="collapse navbar-collapse">
    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
      <li className="nav-item">
        <Link className="nav-link" to="/">
          Home
        </Link>
      </li>

      {token ? (
        <>
          <li className="nav-item">
            <Link className="nav-link" to="/profile">
              Profile
            </Link>
          </li>

          <li className="nav-item">
            <button
              className="nav-link btn btn-link text-white"
              onClick={logout}
              style={{ textDecoration: "none" }}
            >
              Logout
            </button>
          </li>
        </>
      ) : (
        <>
          <li className="nav-item">
            <Link className="nav-link" to="/login">
              Login
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/register">
              Register
            </Link>
          </li>
        </>
      )}
    </ul>

    <Link to="/cart" className="btn btn-outline-info">
      🛒 Total: ${getTotal().toLocaleString("es-CL")}
    </Link>
  </div>
</nav>
  );
};

export default Navbar;

// El primer código del componente `Navbar` es una implementación más básica y estática:

// 	•	Navegación con Botones: Todos los elementos navegables son simples botones HTML (`<button>`). Estos botones no tienen una funcionalidad de enrutamiento real implementada en este fragmento, lo que significa que al hacer clic en ellos no cambiaría la URL de la aplicación de React de forma nativa sin JavaScript adicional.
// 	•	Lógica de Autenticación Simple: Incluye una lógica condicional basada en una variable `token` (`false` en este ejemplo). Si `token` fuera `true`, mostraría botones para `Profile` y `Logout`; de lo contrario, mostraría `Login` y `Register`. Esta lógica es una simulación y no está conectada a un sistema de autenticación real.
// 	•	Total del Carrito Fijo: El total del carrito (`total`) es una constante fija (`25000`) y solo se muestra, sin interacción.
// 	•	Estilo Básico de Bootstrap: Utiliza clases de Bootstrap para la barra de navegación oscura (`bg-dark`) y para organizar los elementos (`d-flex`, `gap-2`).


// const Navbar = () => {
//   const total = 25000
//   const token = false

//   return (
//     <nav className="navbar navbar-dark bg-dark px-4">
//       <span className="navbar-brand">🍕 Pizzería Mamma Mía</span>

//       <div className="d-flex gap-2">
//         <button className="btn btn-outline-light">🍕 Home</button>

//         {token ? (
//           <>
//             <button className="btn btn-outline-light">🔓 Profile</button>
//             <button className="btn btn-outline-light">🔒 Logout</button>
//           </>
//         ) : (
//           <>
//             <button className="btn btn-outline-light">🔐 Login</button>
//             <button className="btn btn-outline-light">🔐 Register</button>
//           </>
//         )}

//         <button className="btn btn-success">
//           🛒 Total: ${total.toLocaleString('es-CL')}
//         </button>
//       </div>
//     </nav>
//   )
// }

// export default Navbar