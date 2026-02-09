# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Paso a Paso desde Cero:


HITO 1 - PIZZERÍA MAMMA MÍA
Proyecto React + Vite + Bootstrap
================================

ESTRUCTURA DEL PROYECTO
----------------------
src/
├─ assets/
│  └─ header.jpg
├─ components/
│  ├─ Navbar.jsx
│  ├─ Home.jsx
│  ├─ Header.jsx
│  ├─ CardPizza.jsx
│  └─ Footer.jsx
├─ App.jsx
├─ main.jsx
└─ index.css


======================
ARCHIVO: main.jsx
======================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


======================
ARCHIVO: App.jsx
======================

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <Footer />
    </>
  );
};

export default App;


======================
ARCHIVO: components/Navbar.jsx
======================

const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand">🍕 Pizzería Mamma Mía</span>

      <div className="d-flex gap-2">
        <button className="btn btn-outline-light">🍕 Home</button>

        {token ? (
          <>
            <button className="btn btn-outline-light">🔓 Profile</button>
            <button className="btn btn-outline-light">🔒 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-light">🔐 Login</button>
            <button className="btn btn-outline-light">🔐 Register</button>
          </>
        )}

        <button className="btn btn-success">
          🛒 Total: ${total.toLocaleString("es-CL")}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;


======================
ARCHIVO: components/Home.jsx
======================

import Header from "./Header";
import CardPizza from "./CardPizza";

const Home = () => {
  return (
    <>
      <Header />

      <div className="container mt-5">
        <div className="row">
          <CardPizza
            name="Napolitana"
            price={5950}
            ingredients={["mozzarella", "tomates", "jamón", "orégano"]}
            img="https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_cl.jpg?alt=media&token=6a9a33da-5c00-49d4-9080-784dcc87ec2c"
          />

          <CardPizza
            name="Española"
            price={6950}
            ingredients={["mozzarella", "gorgonzola", "parmesano", "provolone"]}
            img="https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media&token=18b2b821-4d0d-43f2-a1c6-8c57bc388fab"
          />

          <CardPizza
            name="Pepperoni"
            price={6950}
            ingredients={["mozzarella", "pepperoni", "orégano"]}
            img="https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_com.jpg?alt=media&token=e7cde87a-08d5-4040-ac54-90f6c31eb3e3"
          />
        </div>
      </div>
    </>
  );
};

export default Home;


======================
ARCHIVO: components/Header.jsx
======================

const Header = () => {
  return (
    <header
      className="text-white text-center d-flex flex-column justify-content-center"
      style={{
        height: "300px",
        background: `
          linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
          url('/src/assets/header.jpg') center/cover
        `,
      }}
    >
      <h1>¡Pizzería Mamma Mía!</h1>
      <p>Las mejores pizzas artesanales directo a tu mesa</p>
    </header>
  );
};

export default Header;


======================
ARCHIVO: components/CardPizza.jsx
======================

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card">
        <img src={img} className="card-img-top" alt={name} />

        <div className="card-body text-center">
          <h5>{name}</h5>
          <hr />

          <p><strong>Ingredientes:</strong></p>
          <ul className="list-unstyled">
            {ingredients.map((ing, index) => (
              <li key={index}>🍕 {ing}</li>
            ))}
          </ul>

          <hr />
          <h4>${price.toLocaleString("es-CL")}</h4>

          <div className="d-flex justify-content-between">
            <button className="btn btn-outline-primary">Ver más</button>
            <button className="btn btn-primary">Añadir</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;


======================
ARCHIVO: components/Footer.jsx
======================

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center p-3 mt-5">
      © 2021 - Pizzería Mamma Mia! - Todos los derechos reservados
    </footer>
  );
};

export default Footer;



----------------------------------------------------------------------------------------------------

HITO 2 - PIZZERÍA MAMMA MÍA
Formulario de Registro y Login
React + Vite + Bootstrap
================================================

Este documento contiene:
- Explicación paso a paso
- Código completo
- Explicación por líneas
Tal como fue entregado y funcionando.


================================================
ESTRUCTURA UTILIZADA
================================================

src/
├─ components/
│  ├─ Navbar.jsx
│  ├─ Footer.jsx
│  ├─ Register.jsx
│  └─ Login.jsx
├─ App.jsx
└─ main.jsx


================================================
ARCHIVO: components/Register.jsx
================================================

CÓDIGO:
-------

import { useState } from "react";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setMessage("❌ Todos los campos son obligatorios");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("❌ Las contraseñas no coinciden");
      return;
    }

    setMessage("✅ Registro exitoso");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4">Registro</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Confirmar contraseña</label>
          <input
            type="password"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Registrarse
        </button>
      </form>

      {message && <p className="text-center mt-3">{message}</p>}
    </div>
  );
};

export default Register;


EXPLICACIÓN:
------------
- useState permite manejar el estado del formulario.
- Cada input está controlado por React.
- handleSubmit valida:
  1. Campos vacíos
  2. Largo del password
  3. Coincidencia de contraseñas
- setMessage muestra mensajes dinámicos.


================================================
ARCHIVO: components/Login.jsx
================================================

CÓDIGO:
-------

import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("❌ Todos los campos son obligatorios");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setMessage("✅ Login exitoso");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center mb-4">Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Ingresar
        </button>
      </form>

      {message && <p className="text-center mt-3">{message}</p>}
    </div>
  );
};

export default Login;


================================================
ARCHIVO: App.jsx
================================================

CÓDIGO:
-------

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./components/Register";
// import Login from "./components/Login";
// import Home from "./components/Home";

const App = () => {
  return (
    <>
      <Navbar />
      {/* <Home /> */}
      <Register />
      {/* <Login /> */}
      <Footer />
    </>
  );
};

export default App;


================================================
CONCLUSIÓN
================================================

✔ Se cumplen todas las validaciones solicitadas.
✔ Se usa useState y eventos correctamente.
✔ El código es claro, ordenado y evaluable.
✔ El proyecto cumple completamente el Hito 2.


Hito: 3

✅ Estado actual del Hito 3
	•	✔️ pizzaCart importado correctamente
	•	✔️ useState manejando el carrito
	•	✔️ Imágenes cargando
	•	✔️ Botones + / − funcionando
	•	✔️ Eliminación cuando count = 0
	•	✔️ Total calculado correctamente
	•	✔️ Botón Ir a pagar presente


## Explicación Detallada del Componente `Cart` (Código 1) para Principiantes

Este documento explica el primer código del componente `Cart` de React, desglosando cada línea y su propósito, ideal para quienes se inician en el desarrollo con React.

```jsx
1 import { useState } from "react";
2 import { pizzaCart } from "../assets/pizzas";
```

*   **Línea 1**: `import { useState } from "react";`
    *   Aquí estamos importando una función especial de React llamada `useState`. En React, los componentes necesitan una forma de "recordar" cosas que pueden cambiar, como la cantidad de productos en un carrito. `useState` nos permite hacer eso. Es como una caja donde guardamos un valor y React nos avisa si ese valor cambia para que la pantalla se actualice.

*   **Línea 2**: `import { pizzaCart } from "../assets/pizzas";`
    *   Esta línea importa una variable llamada `pizzaCart` desde un archivo que se encuentra en la ruta `../assets/pizzas`. `pizzaCart` probablemente es una lista inicial de pizzas que ya están en el carrito cuando la aplicación se carga por primera vez. Es la información de partida para nuestro carrito.

```jsx
4 const Cart = () => {
5   const [cart, setCart] = useState(pizzaCart);
```

*   **Línea 4**: `const Cart = () => {`
    *   Aquí definimos nuestro componente de React. `Cart` es el nombre de nuestro componente (siempre empiezan con mayúscula). `() => { ... }` es una forma moderna de escribir funciones en JavaScript, y en React, los componentes son funciones que devuelven lo que se debe mostrar en la pantalla.

*   **Línea 5**: `const [cart, setCart] = useState(pizzaCart);`
    *   Esta es la parte clave donde usamos `useState`. 
        *   `useState(pizzaCart)`: Inicializa el estado de nuestro carrito con los datos que importamos de `pizzaCart`.
        *   `[cart, setCart]`: `useState` nos devuelve dos cosas: `cart` es la variable que contiene el estado actual de nuestro carrito (la lista de pizzas y sus cantidades), y `setCart` es una función que usaremos para *actualizar* el estado de `cart`. Cada vez que llamemos a `setCart`, React sabrá que algo cambió y volverá a dibujar el componente en la pantalla con la nueva información.

```jsx
7   const increase = (id) => {
8     const updatedCart = cart.map((item) =>
9       item.id === id
10        ? { ...item, count: item.count + 1 }
11        : item
12    );
13    setCart(updatedCart);
14  };
```

*   **Línea 7**: `const increase = (id) => {`
    *   Definimos una función llamada `increase`. Esta función se encargará de aumentar la cantidad de un producto específico en el carrito. Recibe un `id` como argumento, que es el identificador único del producto que queremos aumentar.

*   **Línea 8**: `const updatedCart = cart.map((item) =>`
    *   Aquí creamos una *nueva* versión de nuestro carrito (`updatedCart`). Usamos el método `map` de JavaScript, que recorre cada `item` (producto) en nuestro `cart` actual y devuelve un nuevo array (una nueva lista) con los cambios que le indiquemos.

*   **Líneas 9-11**: `item.id === id ? { ...item, count: item.count + 1 } : item`
    *   Esta es una expresión condicional (un `if` simplificado). Para cada `item` en el carrito:
        *   `item.id === id`: Pregunta si el `id` del producto actual (`item.id`) es igual al `id` del producto que queremos aumentar.
        *   `? { ...item, count: item.count + 1 }`: Si es `true` (es el producto que buscamos), creamos un *nuevo* objeto para ese producto (`{ ...item }` copia todas sus propiedades) y solo cambiamos su `count` (cantidad) aumentándolo en 1.
        *   `: item`: Si es `false` (no es el producto que buscamos), devolvemos el `item` tal cual, sin cambios.

*   **Línea 13**: `setCart(updatedCart);`
    *   Una vez que tenemos nuestro `updatedCart` (la nueva lista de productos con la cantidad actualizada), usamos la función `setCart` para decirle a React que el estado del carrito ha cambiado. Esto hará que el componente se vuelva a renderizar con la nueva información.

```jsx
16  const decrease = (id) => {
17    const updatedCart = cart
18      .map((item) =>
19        item.id === id
20          ? { ...item, count: item.count - 1 }
21          : item
22      )
23      .filter((item) => item.count > 0);
24
25    setCart(updatedCart);
26  };
```

*   **Línea 16**: `const decrease = (id) => {`
    *   Similar a `increase`, esta función `decrease` reduce la cantidad de un producto. También recibe el `id` del producto.

*   **Líneas 17-22**: `const updatedCart = cart.map((item) => item.id === id ? { ...item, count: item.count - 1 } : item)`
    *   De nuevo, usamos `map` para crear un `updatedCart`. Si encontramos el producto con el `id` correcto, creamos un nuevo objeto para él y disminuimos su `count` en 1. Si no es el producto, lo dejamos igual.

*   **Línea 23**: `.filter((item) => item.count > 0);`
    *   Esta es una adición importante. Después de `map`, usamos `filter`. Esta función crea un nuevo array que solo incluye los `item`s para los cuales la condición `item.count > 0` es verdadera. Esto significa que si la cantidad de un producto llega a 0 o menos después de disminuirlo, ese producto será *eliminado* del carrito.

*   **Línea 25**: `setCart(updatedCart);`
    *   Actualizamos el estado del carrito con la nueva lista, que ahora puede tener cantidades reducidas o productos eliminados.

```jsx
28  const total = cart.reduce(
29    (acc, item) => acc + item.price * item.count,
30    0
31  );
```

*   **Línea 28**: `const total = cart.reduce(`
    *   Calculamos el `total` del pedido. `reduce` es otro método de JavaScript que toma una lista (nuestro `cart`) y la "reduce" a un único valor (en este caso, la suma total).

*   **Línea 29**: `(acc, item) => acc + item.price * item.count,`
    *   Esta es la función que `reduce` aplica a cada `item`.
        *   `acc` (acumulador): Es el total que se ha calculado hasta el momento.
        *   `item`: Es el producto actual que estamos procesando.
        *   `acc + item.price * item.count`: Sumamos al `acc` el precio del producto (`item.price`) multiplicado por su cantidad (`item.count`).

*   **Línea 30**: `0`
    *   Este `0` es el valor inicial de `acc`. Es decir, el total empieza en cero antes de sumar el primer producto.

```jsx
33  return (
34    <div className="container mt-5">
35      <h2 className="mb-4">🛒 Detalle del pedido</h2>
```

*   **Línea 33**: `return (`
    *   Todo lo que está dentro de `return` es lo que nuestro componente `Cart` va a mostrar en la pantalla. En React, esto se escribe usando una sintaxis similar a HTML, llamada JSX.

*   **Línea 34**: `<div className="container mt-5">`
    *   Esto es un `div` de HTML. `className` se usa en React en lugar de `class` para aplicar estilos CSS (probablemente de Bootstrap, por `container` y `mt-5` que significa `margin-top: 5`).

*   **Línea 35**: `<h2 className="mb-4">🛒 Detalle del pedido</h2>`
    *   Un encabezado `h2` que muestra el título del carrito. `mb-4` es otro estilo CSS para `margin-bottom: 4`.

```jsx
37      {cart.map((item) => (
38        <div
39          key={item.id}
40          className="d-flex justify-content-between align-items-center mb-3"
41        >
42          <div className="d-flex align-items-center gap-3">
43            <img src={item.img} alt={item.name} width="60" />
44            <span>{item.name}</span>
45          </div>

46          <div className="d-flex align-items-center gap-3">
47            <span>${item.price.toLocaleString("es-CL")}</span>

48            <button
49              className="btn btn-outline-danger btn-sm"
50              onClick={() => decrease(item.id)}
51            >
52              -
53            </button>

54            <span>{item.count}</span>

55            <button
56              className="btn btn-outline-primary btn-sm"
57              onClick={() => increase(item.id)}
58            >
59              +
60            </button>
61          </div>
62        </div>
63      ))}
```

*   **Línea 37**: `{cart.map((item) => (`
    *   Aquí volvemos a usar `map`, pero esta vez para *mostrar* cada producto en la pantalla. Para cada `item` en nuestro `cart`, vamos a generar un bloque de HTML.

*   **Línea 38**: `<div key={item.id} ... >`
    *   Cada elemento que se genera con `map` en React necesita una propiedad `key` única. Esto ayuda a React a identificar qué elementos han cambiado, se han añadido o se han eliminado de la lista de forma eficiente. Usamos `item.id` porque es único para cada producto.

*   **Líneas 42-44**: `<div className="d-flex align-items-center gap-3"> <img src={item.img} alt={item.name} width="60" /> <span>{item.name}</span> </div>`
    *   Este bloque muestra la imagen del producto (`item.img`), su nombre (`item.name`) y le da un ancho de 60 píxeles. Los `className` son para estilos de diseño (flexbox, alineación, espaciado).

*   **Líneas 46-61**: `<div className="d-flex align-items-center gap-3"> ... </div>`
    *   Este bloque contiene la información del precio y los controles de cantidad para cada producto.

*   **Línea 47**: `<span>${item.price.toLocaleString("es-CL")}</span>`
    *   Muestra el precio del producto. `toLocaleString("es-CL")` formatea el número para que se vea como moneda chilena (por ejemplo, con puntos para miles).

*   **Líneas 49-52**: `<button ... onClick={() => decrease(item.id)}> - </button>`
    *   Un botón con el texto `-`. Cuando se hace clic (`onClick`), llama a nuestra función `decrease` y le pasa el `id` del producto actual para que sepa qué producto reducir.

*   **Línea 54**: `<span>{item.count}</span>`
    *   Muestra la cantidad actual de este producto en el carrito.

*   **Líneas 56-59**: `<button ... onClick={() => increase(item.id)}> + </button>`
    *   Similar al botón de `-`, este botón `+` llama a la función `increase` con el `id` del producto para aumentar su cantidad.

```jsx
69      <hr />
70
71      <h4>Total: ${total.toLocaleString("es-CL")}</h4>
72
73      <button className="btn btn-success mt-3">
74        Ir a pagar
75      </button>
76    </div>
77  );
78};
79
80 export default Cart;
```

*   **Línea 69**: `<hr />`
    *   Una línea horizontal para separar visualmente los productos del total.

*   **Línea 71**: `<h4>Total: ${total.toLocaleString("es-CL")}</h4>`
    *   Muestra el total calculado del carrito, también formateado como moneda chilena.

*   **Líneas 73-75**: `<button className="btn btn-success mt-3"> Ir a pagar </button>`
    *   Un botón verde (`btn-success`) que simula la acción de ir a pagar. Actualmente no tiene ninguna funcionalidad (`onClick`) asignada, pero es un marcador de posición para el siguiente paso.

*   **Línea 76**: `</div>`
    *   Cierra el `div` principal que envuelve todo el contenido del componente.

*   **Línea 78**: `};`
    *   Cierra la definición de la función `Cart`.

*   **Línea 80**: `export default Cart;`
    *   Esta línea hace que nuestro componente `Cart` esté disponible para ser usado en otras partes de nuestra aplicación React. `export default` significa que `Cart` es lo principal que este archivo ofrece a otros archivos que lo importen.

En resumen, este código crea un carrito de compras interactivo donde los usuarios pueden ver los productos, ajustar sus cantidades y ver el total actualizado, todo ello gestionado de forma eficiente por React.



Hito 4:

🧪 Checklist rápido (MUY IMPORTANTE)

✔ Backend corriendo en http://localhost:8080
✔ /api/pizzas devuelve JSON
✔ Home.jsx NO importa pizzas.js
✔ useEffect tiene []
✔ CardPizza recibe bien las props

## Explicación Detallada del Componente `Home`

Este documento explica el segundo código del componente `Home` de React, desglosando cada línea y su propósito. Esta versión es más avanzada, ya que obtiene los datos de las pizzas de una fuente externa (una API), lo cual es muy común en aplicaciones web reales.

```jsx
1 import { useEffect, useState } from "react";
2 import CardPizza from "../components/CardPizza";
```

*   **Línea 1**: `import { useEffect, useState } from "react";`
    *   Aquí importamos dos funciones especiales de React: `useState` (que ya conocimos, para guardar información que puede cambiar) y `useEffect`. `useEffect` es como un "observador" que nos permite ejecutar código en momentos específicos del ciclo de vida de un componente, por ejemplo, cuando el componente aparece en la pantalla por primera vez, o cuando alguna información cambia. Es perfecto para hacer cosas como cargar datos de una API.

*   **Línea 2**: `import CardPizza from "../components/CardPizza";`
    *   Importamos otro componente de React llamado `CardPizza`. Este componente es el encargado de mostrar la información de una sola pizza (su nombre, precio, imagen, etc.). Lo usaremos para mostrar cada pizza que obtengamos.

```jsx
4 const Home = () => {
5   const [pizzas, setPizzas] = useState([]);
6   const [loading, setLoading] = useState(true);
```

*   **Línea 4**: `const Home = () => {`
    *   Definimos nuestro componente principal, `Home`. Este componente será la página de inicio de nuestra aplicación.

*   **Línea 5**: `const [pizzas, setPizzas] = useState([]);`
    *   Usamos `useState` para crear una variable `pizzas` que guardará la lista de pizzas que obtendremos. Inicialmente, la inicializamos como un array vacío (`[]`), porque al principio no tenemos ninguna pizza. `setPizzas` será la función que usaremos para actualizar esta lista cuando los datos lleguen.

*   **Línea 6**: `const [loading, setLoading] = useState(true);`
    *   Creamos otra variable de estado llamada `loading` (cargando). La inicializamos en `true` porque, al principio, estamos esperando que las pizzas se carguen. `setLoading` nos permitirá cambiar este estado a `false` una vez que las pizzas hayan llegado o si ha habido un error.

```jsx
8   useEffect(() => {
9     const getPizzas = async () => {
10      try {
11        const res = await fetch("http://localhost:8080/api/pizzas");
12        const data = await res.json();
13        setPizzas(data);
14      } catch (error) {
15        console.error("Error al cargar pizzas:", error);
16      } finally {
17        setLoading(false);
18      }
19    };
20
21    getPizzas();
22  }, []);
```

*   **Línea 8**: `useEffect(() => { ... }, []);`
    *   Aquí es donde entra en juego `useEffect`. Le decimos a React que ejecute el código dentro de las llaves `{ ... }`.
    *   El `[]` al final es muy importante: significa que este código solo se ejecutará *una vez* cuando el componente `Home` aparece en la pantalla por primera vez. Esto es ideal para cargar datos iniciales.

*   **Línea 9**: `const getPizzas = async () => {`
    *   Dentro de `useEffect`, definimos una función `getPizzas`. La palabra `async` significa que esta función realizará operaciones que toman tiempo (como pedir datos a un servidor) y que no sabemos cuándo terminarán. Esto nos permite usar `await` dentro de ella.

*   **Línea 10**: `try {`
    *   El bloque `try` es como un "intento". Ponemos aquí el código que podría fallar (como una conexión a internet). Si todo sale bien, el código dentro de `try` se ejecuta. Si hay un problema, el control pasa al bloque `catch`.

*   **Línea 11**: `const res = await fetch("http://localhost:8080/api/pizzas");`
    *   Esta es la línea clave para obtener datos. `fetch` es una función de JavaScript que nos permite hacer peticiones a servidores web. Le pasamos la dirección (`URL`) de donde queremos obtener las pizzas (`http://localhost:8080/api/pizzas`).
    *   `await` significa "espera a que esta operación termine antes de continuar". La respuesta del servidor se guarda en la variable `res`.

*   **Línea 12**: `const data = await res.json();`
    *   La respuesta `res` del servidor no es directamente la lista de pizzas, sino un objeto que contiene la respuesta completa. Para obtener los datos reales (que suelen venir en formato JSON), usamos `res.json()`. De nuevo, `await` espera a que esta conversión se complete, y los datos de las pizzas se guardan en `data`.

*   **Línea 13**: `setPizzas(data);`
    *   Una vez que tenemos los datos de las pizzas en `data`, usamos `setPizzas` (la función que obtuvimos de `useState`) para actualizar el estado de `pizzas` con esta nueva información. Esto hará que React se dé cuenta de que hay nuevas pizzas y las muestre en la pantalla.

*   **Línea 14**: `} catch (error) {`
    *   Si algo sale mal en el bloque `try` (por ejemplo, si el servidor no responde o la dirección es incorrecta), el código dentro de `catch` se ejecuta. `error` contendrá información sobre lo que falló.

*   **Línea 15**: `console.error("Error al cargar pizzas:", error);`
    *   Aquí simplemente mostramos un mensaje de error en la consola del navegador para que los desarrolladores puedan ver qué salió mal.

*   **Línea 16**: `} finally {`
    *   El bloque `finally` siempre se ejecuta, tanto si el `try` tuvo éxito como si el `catch` manejó un error. Es útil para limpiar o finalizar operaciones.

*   **Línea 17**: `setLoading(false);`
    *   En este caso, una vez que la operación de carga de pizzas ha terminado (ya sea con éxito o con error), cambiamos el estado `loading` a `false`. Esto indica que ya no estamos cargando y que podemos mostrar el contenido principal.

*   **Línea 21**: `getPizzas();`
    *   Esta línea es la que *llama* a la función `getPizzas` que acabamos de definir, poniéndola en marcha.

```jsx
24  if (loading) {
25    return <p className="text-center mt-5">Cargando pizzas 🍕...</p>;
26  }
```

*   **Línea 24**: `if (loading) {`
    *   Aquí comprobamos el estado de `loading`. Si `loading` es `true` (es decir, todavía estamos esperando las pizzas).

*   **Línea 25**: `return <p className="text-center mt-5">Cargando pizzas 🍕...</p>;`
    *   Si estamos cargando, el componente `Home` devuelve un simple párrafo que dice "Cargando pizzas 🍕...". Esto es lo que el usuario verá mientras espera los datos.

```jsx
28  return (
29    <div className="container mt-5">
30      <div className="row">
31        {pizzas.map((pizza) => (
32          <CardPizza
33            key={pizza.id}
34            name={pizza.name}
35            price={pizza.price}
36            ingredients={pizza.ingredients}
37            img={pizza.img}
38          />
39        ))}
40      </div>
41    </div>
42  );
43};
44
45 export default Home;
```

*   **Línea 28**: `return (`
    *   Si `loading` es `false` (es decir, las pizzas ya se cargaron), el componente `Home` devuelve este bloque de JSX.

*   **Líneas 29-30**: `<div className="container mt-5"> <div className="row">`
    *   Estos son elementos `div` de HTML con clases de estilo (probablemente de Bootstrap) para organizar el contenido en un contenedor y una fila.

*   **Línea 31**: `{pizzas.map((pizza) => (`
    *   Aquí usamos el método `map` en nuestro array `pizzas` (que ahora contiene los datos de la API). Para cada `pizza` en la lista, vamos a renderizar un componente `CardPizza`.

*   **Líneas 32-38**: `<CardPizza key={pizza.id} name={pizza.name} price={pizza.price} ingredients={pizza.ingredients} img={pizza.img} />`
    *   Para cada pizza, creamos un componente `CardPizza`. Le pasamos la información de cada pizza (su `id`, `name`, `price`, `ingredients`, `img`) como "props" (propiedades). El `key={pizza.id}` es importante para que React pueda identificar cada `CardPizza` de forma única.

*   **Línea 45**: `export default Home;`
    *   Esta línea hace que nuestro componente `Home` esté disponible para ser usado en otras partes de nuestra aplicación React.

En resumen, este código crea una página de inicio dinámica que se conecta a un servidor para obtener la lista de pizzas. Muestra un mensaje de carga mientras espera los datos y luego renderiza cada pizza usando el componente `CardPizza`. También incluye un manejo básico de errores para cuando la conexión al servidor falla.


## Explicación Detallada del Componente `Pizza` para Principiantes

Este documento explica el código del componente `Pizza` de React, desglosando cada línea y su propósito. Este componente es responsable de mostrar los detalles de una pizza específica, obteniendo su información de una API.

```jsx
1 import { useEffect, useState } from "react";
```

*   **Línea 1**: `import { useEffect, useState } from "react";`
    *   Aquí importamos dos funciones esenciales de React: `useState` y `useEffect`. Como ya hemos visto, `useState` nos permite añadir "estado" (información que puede cambiar) a nuestros componentes funcionales. `useEffect` nos permite realizar "efectos secundarios", como la obtención de datos de una API, después de que el componente se renderiza.

```jsx
3 const Pizza = () => {
4   const [pizza, setPizza] = useState(null);
5   const [loading, setLoading] = useState(true);
```

*   **Línea 3**: `const Pizza = () => {`
    *   Definimos nuestro componente de React llamado `Pizza`. Este componente, al igual que `Home` o `Cart`, es una función que devolverá lo que se mostrará en la pantalla.

*   **Línea 4**: `const [pizza, setPizza] = useState(null);`
    *   Creamos una variable de estado `pizza` que almacenará los detalles de la pizza que vamos a cargar. La inicializamos con `null` porque, al principio, no tenemos ninguna pizza cargada. `setPizza` será la función para actualizar esta variable cuando los datos lleguen.

*   **Línea 5**: `const [loading, setLoading] = useState(true);`
    *   Creamos otra variable de estado `loading` (cargando). La inicializamos en `true` para indicar que estamos esperando los datos de la pizza. `setLoading` se usará para cambiar este estado a `false` una vez que la pizza se haya cargado (o haya ocurrido un error).

```jsx
7   // ID simulado (luego vendrá por params)
8   const pizzaId = "P001";
```

*   **Línea 7-8**: `const pizzaId = "P001";`
    *   Aquí definimos una constante `pizzaId` con un valor fijo ("P001"). Esto es un **ID simulado**. En una aplicación real, este `pizzaId` no sería fijo, sino que se obtendría dinámicamente de la URL (por ejemplo, si la URL fuera `/pizza/P001`, el `P001` se extraería de ahí). El comentario `(luego vendrá por params)` indica que esto es una simplificación temporal.

```jsx
10  useEffect(() => {
11    const getPizza = async () => {
12      try {
13        const res = await fetch(
14          `http://localhost:8080/api/pizzas/${pizzaId}`
15        );
16        const data = await res.json();
17        setPizza(data);
18      } catch (error) {
19        console.error("Error al cargar la pizza:", error);
20      } finally {
21        setLoading(false);
22      }
23    };
24
25    getPizza();
26  }, []);
```
Pizza.jsx
Explicación Detallada del Componente `Pizza` para Principiantes
Este documento explica el código del componente `Pizza` de React, desglosando cada línea y su propósito. Este componente es responsable de mostrar los detalles de una pizza específica, obteniendo su información de una API.

🧪 Checklist rápido

✔ Backend activo
✔ Endpoint /api/pizzas/:id funciona
✔ Pizza.jsx usa useEffect + fetch
✔ Home.jsx comentado
✔ Se muestra una sola pizza

*   **Línea 10**: `useEffect(() => { ... }, []);`
    *   Al igual que en el componente `Home`, usamos `useEffect` para ejecutar código después de que el componente se renderiza. El array vacío `[]` como segundo argumento asegura que esta función se ejecute solo una vez, cuando el componente `Pizza` aparece por primera vez en la pantalla.

*   **Línea 11**: `const getPizza = async () => {`
    *   Definimos una función asíncrona `getPizza` que se encargará de obtener los datos de la pizza de la API.

*   **Línea 12**: `try {`
    *   Comienza un bloque `try-catch-finally` para manejar posibles errores durante la obtención de datos.

*   **Líneas 13-15**: `const res = await fetch( `http://localhost:8080/api/pizzas/${pizzaId}` );`
    *   Aquí realizamos la petición a la API. Observa que la URL ahora incluye el `pizzaId` (`${pizzaId}`) para solicitar los detalles de una pizza específica. `fetch` envía la solicitud y `await` espera la respuesta, que se guarda en `res`.

*   **Línea 16**: `const data = await res.json();`
    *   Convertimos la respuesta del servidor a formato JSON y la guardamos en `data`.

*   **Línea 17**: `setPizza(data);`
    *   Actualizamos el estado `pizza` con los datos recibidos de la API. Esto hará que React vuelva a renderizar el componente con la información de la pizza.

*   **Línea 18**: `} catch (error) {`
    *   Si ocurre un error durante la petición o el procesamiento de la respuesta, este bloque se ejecuta.

*   **Línea 19**: `console.error("Error al cargar la pizza:", error);`
    *   Se imprime un mensaje de error en la consola del navegador.

*   **Línea 20**: `} finally {`
    *   Este bloque se ejecuta siempre, sin importar si hubo éxito o error.

*   **Línea 21**: `setLoading(false);`
    *   Una vez que la operación de carga ha terminado (ya sea con éxito o con error), cambiamos el estado `loading` a `false`.

*   **Línea 25**: `getPizza();`
    *   Llamamos a la función `getPizza` para iniciar el proceso de carga de datos.

```jsx
28  if (loading) {
29    return <p className="text-center mt-5">Cargando pizza 🍕...</p>;
30  }
```

*   **Línea 28**: `if (loading) {`
    *   Si la variable `loading` es `true` (todavía estamos esperando los datos).

*   **Línea 29**: `return <p className="text-center mt-5">Cargando pizza 🍕...</p>;`
    *   El componente muestra un mensaje de "Cargando pizza 🍕..." al usuario.

```jsx
33  if (!pizza) {
34    return <p className="text-center mt-5">Pizza no encontrada 😢</p>;
35  }
```

*   **Línea 33**: `if (!pizza) {`
    *   Después de que `loading` sea `false`, comprobamos si `pizza` sigue siendo `null` (o `undefined`). Esto podría ocurrir si la API no devolvió ninguna pizza para el `pizzaId` solicitado o si hubo un error y `setPizza` nunca se llamó con datos válidos.

*   **Línea 34**: `return <p className="text-center mt-5">Pizza no encontrada 😢</p>;`
    *   Si no se encontró la pizza, se muestra un mensaje indicando que la pizza no existe.

```jsx
37  return (
38    <div className="container mt-5">
39      <div className="row">
40        <div className="col-md-6">
41          <img
42            src={pizza.img}
43            alt={pizza.name}
44            className="img-fluid rounded"
45          />
46        </div>

47        <div className="col-md-6">
48          <h2 className="text-capitalize">{pizza.name}</h2>
49          <p>{pizza.desc}</p>

50          <h5>Ingredientes:</h5>
51          <ul>
52            {pizza.ingredients.map((ing, index) => (
53              <li key={index}>🍕 {ing}</li>
54            ))}
55          </ul>

56          <h4 className="mt-3">
57            Precio: ${pizza.price.toLocaleString("es-CL")}
58          </h4>

59          <button className="btn btn-danger mt-3">
60            Añadir 🛒
61          </button>
62        </div>
63      </div>
64    </div>
65  );
66};

67 export default Pizza;
```

*   **Línea 37**: `return (`
    *   Si la pizza se ha cargado correctamente (`loading` es `false` y `pizza` tiene datos), el componente renderiza los detalles de la pizza.

*   **Líneas 38-39**: `<div className="container mt-5"> <div className="row">`
    *   Estructura básica de HTML con clases de Bootstrap para un diseño responsivo.

*   **Líneas 40-45**: `<div className="col-md-6"> <img src={pizza.img} alt={pizza.name} className="img-fluid rounded" /> </div>`
    *   Este bloque muestra la imagen de la pizza. `pizza.img` es la URL de la imagen, `pizza.name` es el texto alternativo, y las clases `img-fluid rounded` son para estilos.

*   **Líneas 47-48**: `<div className="col-md-6"> <h2 className="text-capitalize">{pizza.name}</h2>`
    *   Este bloque muestra el nombre de la pizza (`pizza.name`) como un encabezado `h2`.

*   **Línea 49**: `<p>{pizza.desc}</p>`
    *   Muestra la descripción de la pizza (`pizza.desc`) en un párrafo.

*   **Líneas 50-54**: `<h5>Ingredientes:</h5> <ul> {pizza.ingredients.map((ing, index) => ( <li key={index}>🍕 {ing}</li> ))} </ul>`
    *   Muestra una lista de ingredientes. `pizza.ingredients` es un array, y usamos `map` para recorrerlo y crear un elemento de lista (`<li>`) para cada ingrediente. `key={index}` se usa porque cada ingrediente es único dentro de la lista.

*   **Líneas 56-57**: `<h4 className="mt-3"> Precio: ${pizza.price.toLocaleString("es-CL")} </h4>`
    *   Muestra el precio de la pizza, formateado para la región de Chile.

*   **Líneas 59-61**: `<button className="btn btn-danger mt-3"> Añadir 🛒 </button>`
    *   Un botón para "Añadir" la pizza al carrito. Actualmente no tiene funcionalidad (`onClick`) asignada, pero es un marcador de posición.

*   **Línea 67**: `export default Pizza;`
    *   Exporta el componente `Pizza` para que pueda ser utilizado en otras partes de la aplicación.

En resumen, este componente `Pizza` es un ejemplo de cómo construir una página de detalles de producto en React. Se encarga de obtener la información de una pizza específica de una API, mostrar un estado de carga, manejar el caso de que la pizza no se encuentre, y finalmente renderizar todos los detalles de la pizza de forma atractiva.


Hito 5. 
✅ CHECKLIST PASO 2
	•	Carpeta pages creada
	•	Componentes movidos
	•	Imports corregidos
	•	App corre sin errores


🥇 PASO 1 — Instalar React Router

📍 Ubicación correcta
Debes estar en la carpeta del frontend
(es decir, donde está package.json de mammamia-desde-cero-hito5)

👉 En la terminal ejecuta:
npm install react-router-dom
✔️ Si todo sale bien, verás:
	•	Paquetes instalados
	•	Nada en rojo
	•	Se actualiza package.json

  🔍 Cómo confirmar que se instaló bien

Abre package.json y revisa que exista algo como:
"dependencies": {
  "react-router-dom": "^6.x.x"
}👉 Con eso, instalación lista.

🥈 PASO 2 — Configuración base (BrowserRouter)

Ahora vamos a activar React Router en tu app.

📁 Archivo: src/main.jsx (Vite)

Tu archivo probablemente se ve así:
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

✨ Modificación necesaria

Debes envolver <App /> con <BrowserRouter>.

🔧 Código final correcto:
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

🧠 Qué hicimos (concepto clave)
	•	BrowserRouter:
	•	Escucha la URL del navegador
	•	Permite que React cambie de “página” sin recargar
	•	Solo se usa UNA VEZ, en main.jsx

👉 Si esto no está, ninguna ruta funcionará.

⸻

🧪 PASO 3 — Prueba rápida (muy importante)
	1.	Guarda todo
	2.	Ejecuta (si no está corriendo):
  npm run dev

  	3.	Abre el navegador

✅ Resultado esperado:
	•	La app carga normal
	•	No hay errores en consola
	•	Aún no hay rutas (eso viene en el paso 2)
✅ CHECKLIST PASO 1
	•	react-router-dom instalado
	•	BrowserRouter configurado
	•	App sigue funcionando


🥈 PASO 2 — Mover componentes a /pages

📌 Objetivo del paso
Separar:
	•	Pages → vistas completas (rutas)
	•	Components → piezas reutilizables

Esto NO cambia lógica, solo estructura.
🗂️ Estructura actual (típica)

Probablemente tienes algo así:
src/
 ├─ components/
 │   ├─ Home.jsx
 │   ├─ Register.jsx
 │   ├─ Login.jsx
 │   ├─ Cart.jsx
 │   ├─ Pizza.jsx
 │   ├─ Navbar.jsx
 │   ├─ Footer.jsx
 │   └─ CardPizza.jsx

 ✅ Nueva estructura correcta (obligatoria)

Debes dejarla así:
src/
 ├─ components/
 │   ├─ Navbar.jsx
 │   ├─ Footer.jsx
 │   └─ CardPizza.jsx
 │
 ├─ pages/
 │   ├─ Home.jsx
 │   ├─ Register.jsx
 │   ├─ Login.jsx
 │   ├─ Cart.jsx
 │   └─ Pizza.jsx

 👉 NO copies, mueve los archivos.
 🛠️ PASO A PASO (sin perderse)

1️⃣ Crea la carpeta
src/pages
2️⃣ Mueve estos archivos

Desde components → pages:
	•	Home.jsx
	•	Register.jsx
	•	Login.jsx
	•	Cart.jsx
	•	Pizza.jsx
  ⚠️ PASO CLAVE — Arreglar imports internos

Después de moverlos, algunos imports cambian.

Ejemplo típico (Home.jsx)

ANTES:import CardPizza from "./CardPizza";
DESPUÉS:import CardPizza from "../components/CardPizza";


4. Implementa un componente NotFound que se muestre cuando una ruta no exista.
Utiliza tu creatividad para esta página, pero debe contener un enlace que redirija a la
ruta “/”
.

## Explicación Detallada del Componente `NotFound` para Principiantes

Este documento explica el código del componente `NotFound` de React, desglosando cada línea y su propósito. Este componente es crucial para mejorar la experiencia del usuario cuando intenta acceder a una página que no existe en nuestra aplicación.

```jsx
1 import { Link } from "react-router-dom";
```

*   **Línea 1**: `import { Link } from "react-router-dom";`
    *   Aquí importamos un componente especial llamado `Link` de la librería `react-router-dom`. Esta librería es la que nos permite manejar la navegación (cambiar de página) en una aplicación de React sin que la página se recargue completamente. El componente `Link` es como una etiqueta `<a>` de HTML, pero optimizada para React, permitiendo una navegación más fluida dentro de la aplicación.

```jsx
3 const NotFound = () => {
4   return (
5     <div className="container text-center mt-5">
6       <h1 className="display-4">404 😢</h1>
7       <p className="lead">La página que buscas no existe</p>
```

*   **Línea 3**: `const NotFound = () => {`
    *   Definimos nuestro componente funcional de React llamado `NotFound`. Este componente se mostrará cuando el usuario intente acceder a una ruta (URL) que no ha sido definida en nuestra aplicación.

*   **Línea 4**: `return (`
    *   Todo lo que está dentro de `return` es el código JSX (similar a HTML) que este componente mostrará en la pantalla.

*   **Línea 5**: `<div className="container text-center mt-5">`
    *   Este es un contenedor `div` de HTML. Las clases `className="container text-center mt-5"` son clases de Bootstrap que se usan para estilizar el `div`:
        *   `container`: Centra el contenido y le da un ancho máximo.
        *   `text-center`: Centra el texto horizontalmente.
        *   `mt-5`: Añade un margen superior (`margin-top`) de 5 unidades, empujando el contenido hacia abajo.

*   **Línea 6**: `<h1 className="display-4">404 😢</h1>`
    *   Un encabezado `h1` que muestra el clásico código de error "404" y un emoji triste. `display-4` es una clase de Bootstrap que hace el texto más grande y prominente.

*   **Línea 7**: `<p className="lead">La página que buscas no existe</p>`
    *   Un párrafo (`<p>`) que proporciona un mensaje más amigable al usuario. `lead` es una clase de Bootstrap que hace el texto un poco más grande y con más énfasis.

```jsx
9       <Link to="/" className="btn btn-primary mt-3">
10        Volver al inicio
11      </Link>
```

*   **Línea 9**: `<Link to="/" className="btn btn-primary mt-3">`
    *   Aquí usamos el componente `Link` que importamos. En lugar de una etiqueta `<a>` normal, usamos `Link` para que la navegación sea manejada por `react-router-dom`.
        *   `to="/"`: Esta es la propiedad más importante. Le dice al `Link` a qué ruta debe navegar el usuario cuando se haga clic. En este caso, `"/"` representa la página de inicio de nuestra aplicación.
        *   `className="btn btn-primary mt-3"`: Estas son clases de Bootstrap para estilizar el `Link` como un botón azul (`btn btn-primary`) con un margen superior (`mt-3`).

*   **Línea 10**: `Volver al inicio`
    *   Este es el texto que se mostrará dentro del botón.

*   **Línea 11**: `</Link>`
    *   Cierra el componente `Link`.

```jsx
12    </div>
13  );
14};
15
16 export default NotFound;
```

*   **Línea 12**: `</div>`
    *   Cierra el `div` principal que contiene todo el contenido del componente.

*   **Línea 14**: `};`
    *   Cierra la definición de la función `NotFound`.

*   **Línea 16**: `export default NotFound;`
    *   Esta línea hace que nuestro componente `NotFound` esté disponible para ser utilizado en otras partes de nuestra aplicación React, generalmente en la configuración de rutas para manejar URLs no válidas.

En resumen, el componente `NotFound` es una página de error 404 simple y amigable. Utiliza el componente `Link` de `react-router-dom` para ofrecer al usuario una forma fácil y rápida de volver a la página de inicio de la aplicación, mejorando la usabilidad cuando se encuentra con una ruta incorrecta.




## Explicación Detallada del Componente `App` (Configuración de Rutas) para Principiantes

Este documento explica el código del componente `App` de React, desglosando cada línea y su propósito. Este componente es el corazón de la aplicación, ya que define cómo se organizan las diferentes "páginas" y cómo el usuario navega entre ellas utilizando `react-router-dom`.

```jsx
1 import { Routes, Route } from "react-router-dom";
```

*   **Línea 1**: `import { Routes, Route } from "react-router-dom";`
    *   Aquí importamos dos componentes muy importantes de la librería `react-router-dom`: `Routes` y `Route`. Esta librería es la herramienta estándar en React para manejar la navegación entre diferentes vistas o "páginas" de nuestra aplicación sin que la página se recargue completamente, lo que ofrece una experiencia de usuario más fluida.
        *   `Routes`: Es un contenedor que agrupa todas nuestras `Route`s. Se encarga de buscar la primera `Route` que coincida con la URL actual del navegador.
        *   `Route`: Define una ruta individual. Le decimos qué `path` (ruta de la URL) debe coincidir y qué `element` (componente de React) debe mostrar cuando esa ruta se activa.

```jsx
3 import Home from "./pages/Home";
4 import Login from "./pages/Login";
5 import Register from "./pages/Register";
6 import Cart from "./pages/Cart";
7 import Pizza from "./pages/Pizza";
8 import Profile from "./pages/Profile";
9 import NotFound from "./pages/NotFound";
```

*   **Líneas 3-9**: `import ... from "./pages/...";`
    *   Estas líneas importan todos los componentes que representan las diferentes "páginas" de nuestra aplicación. Cada uno de estos componentes (como `Home`, `Login`, `Cart`, `Pizza`, `NotFound`, etc.) es una vista completa que se mostrará cuando el usuario navegue a su URL correspondiente. Están ubicados en la carpeta `./pages`.

```jsx
11 import Navbar from "./components/Navbar";
12 import Footer from "./components/Footer";
```

*   **Líneas 11-12**: `import ... from "./components/...";`
    *   Aquí importamos componentes que no son páginas completas, sino partes de la interfaz de usuario que se repiten en varias páginas, como la barra de navegación (`Navbar`) y el pie de página (`Footer`). Estos componentes suelen estar en la carpeta `./components`.

```jsx
14 function App() {
15   return (
16     <>
```

*   **Línea 14**: `function App() {`
    *   Definimos nuestro componente principal de React, llamado `App`. En la mayoría de las aplicaciones de React, `App` es el componente raíz, el que contiene y organiza todos los demás componentes.

*   **Línea 15**: `return (`
    *   Indica que lo que sigue es el JSX (la estructura visual) que este componente va a renderizar.

*   **Línea 16**: `<>`
    *   Esto es un `Fragment` de React. Nos permite agrupar varios elementos JSX sin añadir un `div` extra al HTML final. Es útil cuando queremos devolver múltiples elementos hermanos (como `Navbar`, `Routes` y `Footer`) sin un contenedor adicional.

```jsx
17       <Navbar />
```

*   **Línea 17**: `<Navbar />`
    *   Aquí renderizamos el componente `Navbar`. Esto significa que la barra de navegación se mostrará en la parte superior de *todas* las páginas de nuestra aplicación, ya que está fuera del bloque `Routes`.

```jsx
19       <Routes>
20         <Route path="/" element={<Home />} />
21         <Route path="/login" element={<Login />} />
22         <Route path="/register" element={<Register />} />
23         <Route path="/cart" element={<Cart />} />
24         <Route path="/pizza/p001" element={<Pizza />} />
25         <Route path="/profile" element={<Profile />} />

27         {/* Ruta 404 */}
28         <Route path="*" element={<NotFound />} />
29       </Routes>
```

*   **Línea 19**: `<Routes>`
    *   Este componente de `react-router-dom` es el que escucha los cambios en la URL del navegador y renderiza el primer `Route` que coincide.

*   **Líneas 20-25**: `<Route path="..." element={<... />} />`
    *   Cada una de estas líneas define una ruta específica:
        *   `path`: Es la URL que el usuario debe visitar para que esta ruta se active. Por ejemplo, `path="/"` es la página de inicio, `path="/login"` es la página de inicio de sesión.
        *   `element`: Es el componente de React que se mostrará cuando la `path` coincida. Por ejemplo, si el usuario va a `/login`, se renderizará el componente `<Login />`.
        *   **Nota sobre `/pizza/p001`**: Actualmente, la ruta para `Pizza` está fijada a `/pizza/p001`. En una aplicación real, esta ruta usaría un parámetro dinámico (por ejemplo, `path="/pizza/:id"`) para poder mostrar cualquier pizza según su ID, no solo la `P001`.

*   **Línea 28**: `<Route path="*" element={<NotFound />} />`
    *   Esta es la **ruta comodín** o **ruta 404**. El `path="*"` significa "cualquier ruta que no haya coincidido con ninguna de las rutas anteriores". Si el usuario escribe una URL que no existe en nuestra aplicación, `react-router-dom` mostrará el componente `<NotFound />` que hemos creado para manejar estos casos.

*   **Línea 29**: `</Routes>`
    *   Cierra el contenedor de rutas.

```jsx
31       <Footer />
32     </>
33   );
34 }
```

*   **Línea 31**: `<Footer />`
    *   Aquí renderizamos el componente `Footer`. Al igual que el `Navbar`, el pie de página se mostrará en la parte inferior de *todas* las páginas de nuestra aplicación, ya que está fuera del bloque `Routes`.

*   **Línea 32**: `</>`
    *   Cierra el `Fragment` de React.

*   **Línea 33**: `);`
    *   Cierra la declaración `return`.

*   **Línea 34**: `}`
    *   Cierra la definición de la función `App`.

```jsx
36 export default App;
```

*   **Línea 36**: `export default App;`
    *   Esta línea hace que nuestro componente `App` sea el componente principal que se exporta desde este archivo, permitiendo que sea importado y utilizado para iniciar nuestra aplicación React.

En resumen, el componente `App` es el encargado de definir la estructura general de la aplicación, incluyendo elementos que se ven en todas las páginas (como la barra de navegación y el pie de página) y, lo más importante, de configurar las rutas para que cada URL del navegador muestre el componente de "página" correcto. Es la pieza que une todas las diferentes vistas de nuestra aplicación en una experiencia de usuario coherente.







HITO 6, 

1. Implementa un Context que te permita manejar el carrito de compras de la
aplicación. (2 puntos)

## Explicación Detallada del Componente `CartProvider` para Principiantes

Este documento explica el código del componente `CartProvider` de React, desglosando cada línea y su propósito. Este componente es fundamental porque utiliza el **Context API** de React para gestionar el estado del carrito de compras de forma global, haciendo que la información del carrito y las funciones para manipularlo estén disponibles para cualquier componente que las necesite, sin tener que pasarlas manualmente.

```jsx
1 import { createContext, useState } from "react";
```

*   **Línea 1**: `import { createContext, useState } from "react";`
    *   Aquí importamos dos funciones esenciales de React:
        *   `createContext`: Esta función nos permite crear un "contexto" en React. Piensa en un contexto como un canal de comunicación global o un almacén de datos al que muchos componentes pueden acceder sin que la información tenga que ser pasada manualmente de padre a hijo (lo que se conoce como "prop drilling").
        *   `useState`: Ya la conocemos, nos permite añadir estado (información que puede cambiar) a nuestros componentes funcionales.

```jsx
3 export const CartContext = createContext();
```

*   **Línea 3**: `export const CartContext = createContext();`
    *   Aquí creamos nuestro contexto específico para el carrito de compras y lo llamamos `CartContext`. Lo `export`amos para que otros componentes puedan importarlo y usarlo para acceder a la información del carrito. `createContext()` se llama sin argumentos aquí, lo que significa que el valor por defecto del contexto es `undefined` hasta que un `Provider` le dé un valor.

```jsx
5 const CartProvider = ({ children }) => {
6   const [cart, setCart] = useState([]);
```

*   **Línea 5**: `const CartProvider = ({ children }) => {`
    *   Definimos nuestro componente `CartProvider`. Este es un componente especial que "proveerá" el contexto a todos los componentes que estén dentro de él. La propiedad `children` es una convención en React que se refiere a cualquier contenido que se coloque entre las etiquetas de apertura y cierre de `CartProvider` cuando se usa.

*   **Línea 6**: `const [cart, setCart] = useState([]);`
    *   Dentro de `CartProvider`, creamos una variable de estado `cart` (el carrito en sí) y su función `setCart` para actualizarlo. Inicializamos `cart` como un array vacío (`[]`), ya que al principio el carrito está vacío.

```jsx
9   // Agregar pizza al carrito
10  const addToCart = (pizza) => {
11    const pizzaExists = cart.find((item) => item.id === pizza.id);
12
13    if (pizzaExists) {
14      setCart(
15        cart.map((item) =>
16          item.id === pizza.id
17            ? { ...item, quantity: item.quantity + 1 }
18            : item
19        )
20      );
21    } else {
22      setCart([...cart, { ...pizza, quantity: 1 }]);
23    }
24  };
```

*   **Líneas 9-24**: `const addToCart = (pizza) => { ... };`
    *   Esta función se encarga de añadir una pizza al carrito. Recibe un objeto `pizza` como argumento.
    *   **Línea 11**: `const pizzaExists = cart.find((item) => item.id === pizza.id);`
        *   Usa el método `find` para buscar si la `pizza` que se quiere añadir ya existe en el `cart` (comparando sus `id`s).
    *   **Línea 13**: `if (pizzaExists) { ... }`
        *   Si la pizza ya está en el carrito (`pizzaExists` es verdadero):
            *   **Líneas 14-20**: `setCart(cart.map((item) => item.id === pizza.id ? { ...item, quantity: item.quantity + 1 } : item));`
                *   Actualiza el carrito usando `setCart`. Recorre el `cart` con `map`. Cuando encuentra la pizza existente, crea un nuevo objeto para ella (`{ ...item }` copia todas sus propiedades) y aumenta su `quantity` (cantidad) en 1. Las demás pizzas se devuelven sin cambios.
    *   **Línea 21**: `} else { ... }`
        *   Si la pizza no está en el carrito (`pizzaExists` es falso):
            *   **Línea 22**: `setCart([...cart, { ...pizza, quantity: 1 }]);`
                *   Actualiza el carrito añadiendo la nueva pizza. `[...cart]` crea una copia del carrito actual, y `{ ...pizza, quantity: 1 }` añade la nueva pizza con una `quantity` inicial de 1.

```jsx
26  // Aumentar cantidad
27  const increase = (id) => {
28    setCart(
29      cart.map((item) =>
30        item.id === id
31          ? { ...item, quantity: item.quantity + 1 }
32          : item
33      )
34    );
35  };
```

*   **Líneas 26-35**: `const increase = (id) => { ... };`
    *   Esta función aumenta la cantidad de una pizza específica en el carrito. Recibe el `id` de la pizza. Funciona de manera similar a la parte de `pizzaExists` en `addToCart`, recorriendo el carrito y aumentando la `quantity` de la pizza con el `id` coincidente.

```jsx
37  // Disminuir cantidad
38  const decrease = (id) => {
39    setCart(
40      cart
41        .map((item) =>
42          item.id === id
43            ? { ...item, quantity: item.quantity - 1 }
44            : item
45        )
46        .filter((item) => item.quantity > 0)
47    );
48  };
```

*   **Líneas 37-48**: `const decrease = (id) => { ... };`
    *   Esta función disminuye la cantidad de una pizza específica. Recibe el `id` de la pizza.
    *   **Líneas 41-44**: Primero, usa `map` para recorrer el carrito y disminuir la `quantity` de la pizza con el `id` coincidente en 1.
    *   **Línea 45**: `.filter((item) => item.quantity > 0)`: Después de disminuir la cantidad, usa `filter` para crear un nuevo array que solo incluya las pizzas cuya `quantity` sea mayor que 0. Esto significa que si la cantidad de una pizza llega a 0, se elimina automáticamente del carrito.

```jsx
50  // Eliminar pizza
51  const remove = (id) => {
52    setCart(cart.filter((item) => item.id !== id));
53  };
```

*   **Líneas 50-53**: `const remove = (id) => { ... };`
    *   Esta función elimina completamente una pizza del carrito. Recibe el `id` de la pizza. Usa `filter` para crear un nuevo array que incluya todas las pizzas *excepto* la que tiene el `id` coincidente.

```jsx
55  // Calcular total
56  const getTotal = () => {
57    return cart.reduce(
58      (total, item) => total + item.price * item.quantity,
59      0
60    );
61  };
```

*   **Líneas 55-61**: `const getTotal = () => { ... };`
    *   Esta función calcula el precio total de todos los productos en el carrito. Utiliza el método `reduce` para sumar el `price` de cada `item` multiplicado por su `quantity`. El `0` al final es el valor inicial del `total`.

```jsx
63  return (
64    <CartContext.Provider
65      value={{
66        cart,
67        addToCart,
68        increase,
69        decrease,
70        remove,
71        getTotal,
72      }}
73    >
74      {children}
75    </CartContext.Provider>
76  );
77};

78 export default CartProvider;
```

*   **Línea 63**: `return (`
    *   Indica lo que el componente `CartProvider` va a renderizar.

*   **Línea 64**: `<CartContext.Provider ... >`
    *   Este es el componente `Provider` de nuestro `CartContext`. Es el que realmente hace que la información del contexto esté disponible para sus componentes hijos.

*   **Líneas 65-71**: `value={{ cart, addToCart, increase, decrease, remove, getTotal, }}`
    *   La propiedad `value` es crucial. Aquí le pasamos un objeto que contiene todo lo que queremos que esté disponible a través de este contexto: el estado `cart` y todas las funciones que hemos definido (`addToCart`, `increase`, `decrease`, `remove`, `getTotal`). Cualquier componente que "consuma" este `CartContext` podrá acceder a estas propiedades y funciones.

*   **Línea 73**: `{children}`
    *   Esto renderiza cualquier componente que se haya colocado dentro de las etiquetas `<CartProvider>` cuando se usa. Por ejemplo, si envolvemos toda nuestra aplicación con `<CartProvider><App /></CartProvider>`, entonces `App` y todos sus componentes hijos tendrán acceso al `CartContext`.

*   **Línea 78**: `export default CartProvider;`
    *   Exporta el componente `CartProvider` para que pueda ser importado y utilizado en el componente principal de nuestra aplicación (normalmente `App` o `main.jsx`) para envolver el resto de la aplicación y proporcionar el contexto del carrito.

En resumen, `CartProvider` es un componente que centraliza toda la lógica y el estado del carrito de compras. Utiliza el Context API de React para que cualquier parte de la aplicación pueda añadir, quitar, aumentar o disminuir productos en el carrito, así como obtener el total, sin la necesidad de pasar estas funciones y el estado a través de múltiples niveles de componentes. Es una forma muy eficiente de gestionar el estado global en aplicaciones React.






2. En el Navbar consume el Cart Context para mostrar el precio total de los productos
en el carrito. (2 puntos)

## Explicación Detallada del Archivo de Inicialización (`main.jsx` o `index.js`) para Principiantes

Este documento explica el código del archivo principal de una aplicación de React (comúnmente llamado `main.jsx` o `index.js`), desglosando cada línea y su propósito. Este archivo es el punto de partida de toda la aplicación; es donde React se "conecta" al navegador y donde se configuran los componentes globales que envuelven a toda la aplicación.

```jsx
1 import React from "react";
2 import ReactDOM from "react-dom/client";
3 import App from "./App";
4 import { BrowserRouter } from "react-router-dom";
5 import CartProvider from "./context/CartContext";
```

*   **Línea 1**: `import React from "react";`
    *   Importa la librería principal de React. Es necesaria para que podamos escribir y utilizar componentes de React y la sintaxis JSX.

*   **Línea 2**: `import ReactDOM from "react-dom/client";`
    *   Importa la librería `ReactDOM`. Esta librería es la que se encarga de "renderizar" (dibujar) nuestros componentes de React en el DOM (Document Object Model) del navegador. Es el puente entre el código de React y lo que el usuario ve en la página web.

*   **Línea 3**: `import App from "./App";`
    *   Importa nuestro componente principal `App`. Como vimos anteriormente, `App` es el componente que contiene la estructura de toda nuestra aplicación, incluyendo la barra de navegación, el pie de página y la configuración de las rutas.

*   **Línea 4**: `import { BrowserRouter } from "react-router-dom";`
    *   Importa el componente `BrowserRouter` de la librería `react-router-dom`. Este componente es un "proveedor de contexto" que activa el sistema de enrutamiento de la librería. Al envolver nuestra aplicación con `BrowserRouter`, le damos a todos los componentes hijos (como `App`) la capacidad de usar `Link`, `Routes`, `Route` y otras funcionalidades de enrutamiento.

*   **Línea 5**: `import CartProvider from "./context/CartContext";`
    *   Importa nuestro `CartProvider` que creamos previamente. Este es otro "proveedor de contexto" que se encarga de gestionar el estado global del carrito de compras. Al envolver nuestra aplicación con `CartProvider`, hacemos que el estado del carrito y las funciones para manipularlo estén disponibles para cualquier componente que lo necesite.

```jsx
7 ReactDOM.createRoot(document.getElementById("root")).render(
8   <React.StrictMode>
9     <BrowserRouter>
10      <CartProvider>
11        <App />
12      </CartProvider>
13    </BrowserRouter>
14  </React.StrictMode>
15);
```

*   **Línea 7**: `ReactDOM.createRoot(document.getElementById("root")).render(`
    *   Esta es la línea que inicia todo el proceso de renderizado de React.
        *   `document.getElementById("root")`: Primero, busca en el archivo `index.html` de nuestra aplicación un elemento con el `id="root"`. Este es el `div` donde se montará toda nuestra aplicación de React.
        *   `ReactDOM.createRoot(...)`: Crea una "raíz" de renderizado de React en ese `div`.
        *   `.render(...)`: Le dice a React qué es lo que debe renderizar dentro de esa raíz. Lo que pongamos dentro de los paréntesis de `render()` será el contenido de nuestra aplicación.

*   **Línea 8**: `<React.StrictMode>`
    *   `StrictMode` es una herramienta de React que ayuda a los desarrolladores a escribir mejor código. No renderiza nada visible en la interfaz de usuario, pero activa comprobaciones y advertencias adicionales en la consola sobre posibles problemas en la aplicación. Es una buena práctica usarlo durante el desarrollo.

*   **Línea 9**: `<BrowserRouter>`
    *   Aquí envolvemos nuestra aplicación con el `BrowserRouter`. Esto activa el enrutamiento en toda la aplicación. Cualquier componente dentro de `BrowserRouter` puede ahora usar las funcionalidades de `react-router-dom`.

*   **Línea 10**: `<CartProvider>`
    *   Dentro de `BrowserRouter`, envolvemos nuestra aplicación con `CartProvider`. Esto hace que el contexto del carrito (el estado del carrito y las funciones para manipularlo) esté disponible para todos los componentes que están dentro de él, en este caso, `App` y todos sus hijos.

*   **Línea 11**: `<App />`
    *   Este es nuestro componente principal. Es el corazón de nuestra aplicación. Al estar envuelto por `BrowserRouter` y `CartProvider`, `App` y todos los componentes que renderiza (como `Home`, `Login`, `Cart`, etc.) tendrán acceso tanto al sistema de rutas como al contexto del carrito.

*   **Línea 12**: `</CartProvider>`
    *   Cierra el proveedor del contexto del carrito.

*   **Línea 13**: `</BrowserRouter>`
    *   Cierra el proveedor del contexto de enrutamiento.

*   **Línea 14**: `</React.StrictMode>`
    *   Cierra el modo estricto de React.

*   **Línea 15**: `);`
    *   Cierra la llamada a la función `render`.

En resumen, este archivo es el punto de partida que le dice a React dónde debe renderizar la aplicación (en el `div` con `id="root"`) y qué debe renderizar. Además, configura los "proveedores de contexto" globales (`BrowserRouter` y `CartProvider`) que envuelven al componente principal `App`, dándole a toda la aplicación acceso a funcionalidades clave como el enrutamiento y el estado global del carrito de compras.





## Explicación Detallada del Componente `Navbar` (Con Contexto de Carrito) para Principiantes

Este documento explica el código del componente `Navbar` de React, desglosando cada línea y su propósito. Esta versión de la barra de navegación es más avanzada, ya que se conecta al "contexto" del carrito de compras para mostrar el total de los productos en tiempo real.

```jsx
1 import { Link } from "react-router-dom";
2 import { useContext } from "react";
3 import { CartContext } from "../context/CartContext";
```

*   **Línea 1**: `import { Link } from "react-router-dom";`
    *   Importamos el componente `Link` de `react-router-dom`. Como ya sabemos, `Link` nos permite crear enlaces de navegación internos en nuestra aplicación de React sin recargar la página, lo que mejora la experiencia del usuario.

*   **Línea 2**: `import { useContext } from "react";`
    *   Aquí importamos un nuevo *Hook* de React llamado `useContext`. Este Hook es la forma en que los componentes funcionales pueden "engancharse" (acceder) a los valores que un `Context` (como nuestro `CartContext`) está proporcionando. Es la clave para que nuestro `Navbar` pueda saber cuánto dinero hay en el carrito.

*   **Línea 3**: `import { CartContext } from "../context/CartContext";`
    *   Importamos el `CartContext` que definimos en el archivo `CartContext.jsx`. Este es el "canal" o "almacén" donde se guarda la información del carrito y las funciones para manipularlo. Al importarlo aquí, le decimos a nuestro `Navbar` de qué contexto queremos obtener información.

```jsx
5 const Navbar = () => {
6   const { getTotal } = useContext(CartContext);
```

*   **Línea 5**: `const Navbar = () => {`
    *   Definimos nuestro componente funcional `Navbar`.

*   **Línea 6**: `const { getTotal } = useContext(CartContext);`
    *   Esta es una línea muy importante. Aquí usamos el Hook `useContext` para acceder a los valores que `CartContext` nos está proporcionando. Recuerda que en `CartProvider` le pasamos un objeto con `cart`, `addToCart`, `increase`, `decrease`, `remove` y `getTotal` a la propiedad `value` del `CartContext.Provider`.
    *   Al escribir `const { getTotal } = useContext(CartContext);`, estamos diciendo: "De todo lo que me ofrece `CartContext`, solo me interesa la función `getTotal`". Ahora, `getTotal` es una función que podemos usar directamente en nuestro `Navbar` para saber el total del carrito.

```jsx
8   return (
9     <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
10      <Link className="navbar-brand" to="/">
11        🍕 Mamma Mia
12      </Link>

14      <div className="collapse navbar-collapse">
15        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
16          <li className="nav-item">
17            <Link className="nav-link" to="/">
18              Home
19            </Link>
20          </li>

22          <li className="nav-item">
23            <Link className="nav-link" to="/login">
24              Login
25            </Link>
26          </li>

28          <li className="nav-item">
29            <Link className="nav-link" to="/register">
30              Register
31            </Link>
32          </li>

34          <li className="nav-item">
35            <Link className="nav-link" to="/profile">
36              Profile
37            </Link>
38          </li>
39        </ul>

41        {/* Botón carrito */}
42        <Link to="/cart" className="btn btn-outline-info">
43          🛒 Total: ${getTotal().toLocaleString()}
44        </Link>
45      </div>
46    </nav>
47  );
48 };

50 export default Navbar;
```

*   **Líneas 8-48**: Esta sección es la misma que en la explicación anterior del `Navbar`, donde se define la estructura visual de la barra de navegación utilizando HTML y clases de Bootstrap, y los enlaces de navegación con el componente `Link` de `react-router-dom`.
    *   **Línea 43**: `🛒 Total: ${getTotal().toLocaleString()}`
        *   Esta es la diferencia clave en la parte visual. En lugar de un valor fijo como `$0` o `$25000`, ahora llamamos a la función `getTotal()` que obtuvimos del contexto. Esta función nos devuelve el total actual del carrito. Luego, usamos `.toLocaleString()` para formatear ese número como una moneda, haciéndolo más legible para el usuario.
        *   Esto significa que cada vez que el contenido del carrito cambie (se añada, quite o modifique una pizza), el `CartProvider` actualizará su estado, y como `Navbar` está usando `getTotal` del contexto, React automáticamente volverá a renderizar esta parte del `Navbar` con el nuevo total, mostrando siempre la información actualizada.

*   **Línea 50**: `export default Navbar;`
    *   Exporta el componente `Navbar` para que pueda ser utilizado en otras partes de nuestra aplicación, como en el componente `App`.

En resumen, esta versión del componente `Navbar` es mucho más funcional y dinámica. Gracias al `useContext` y al `CartContext`, la barra de navegación ahora puede "escuchar" los cambios en el carrito de compras de toda la aplicación y mostrar el total actualizado en tiempo real. Esto es un ejemplo poderoso de cómo React Context API permite compartir estados y funciones entre componentes de manera eficiente, haciendo que la aplicación sea más interactiva y coherente.
