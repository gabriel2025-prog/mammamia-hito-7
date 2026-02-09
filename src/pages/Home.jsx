
// El segundo código muestra una evolución hacia una gestión de datos dinámica, obteniendo la información de las pizzas desde una API:

// 	•	Gestión de Estado (`useState`): Introduce dos estados: `pizzas` para almacenar la lista de pizzas obtenida de la API (inicialmente vacía) y `loading` para indicar si los datos aún se están cargando (inicialmente `true`).
// 	•	Efectos Secundarios (`useEffect`): Utiliza el hook `useEffect` para ejecutar una función (`getPizzas`) una única vez cuando el componente se monta (`[]` como segundo argumento). Esta función es la encargada de realizar la llamada a la API.
// 	•	Llamada a la API (`fetch`): Dentro de `getPizzas`, se usa `fetch` para realizar una solicitud HTTP a `http://localhost:8080/api/pizzas`. Una vez que se reciben los datos, se convierten a formato JSON y se actualiza el estado `pizzas` con `setPizzas`.
// 	•	Manejo de Carga: Mientras `loading` es `true`, el componente muestra un mensaje de “Cargando pizzas 🍕…”. Una vez que los datos se han obtenido (o ha ocurrido un error), `setLoading(false)` se ejecuta, y el componente renderiza las `CardPizza`s.
// 	•	Manejo de Errores: Incluye un bloque `try-catch` para manejar posibles errores durante la llamada a la API, registrándolos en la consola. El bloque `finally` asegura que `setLoading(false)` se ejecute siempre, independientemente del éxito o fracaso de la llamada.
// 	•	Flexibilidad y Escalabilidad: Esta aproximación es más robusta para aplicaciones reales, ya que permite que los datos se actualicen dinámicamente y se gestionen escenarios de carga y error, haciendo la aplicación más interactiva y escalable.

// En resumen, el primer código es una implementación básica con datos fijos, mientras que el segundo es una versión más avanzada que simula la obtención de datos de un servidor, lo que es fundamental para aplicaciones web modernas y dinámicas.



import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import CardPizza from "../components/CardPizza";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const getPizzas = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/pizzas");
        const data = await res.json();
        setPizzas(data);
      } catch (error) {
        console.error("Error al cargar pizzas:", error);
      } finally {
        setLoading(false);
      }
    };

    getPizzas();
  }, []);

  if (loading) {
    return <p className="text-center mt-5">Cargando pizzas 🍕...</p>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            // name={pizza.name}
            // price={pizza.price}
            // ingredients={pizza.ingredients}
            // img={pizza.img}
            pizza={pizza}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;








// Análisis Detallado
// El primer código representa una implementación sencilla del componente `Home` donde los datos de las pizzas son estáticos:

// 	•	Importación de Datos: Los datos de las pizzas se importan directamente desde un archivo local (`../assets/pizzas`). Esto significa que la lista de pizzas está predefinida y no cambia a menos que se modifique el archivo fuente.
// 	•	Renderizado Inmediato: Dado que los datos están disponibles desde el inicio, el componente renderiza las `CardPizza`s inmediatamente sin necesidad de gestionar estados de carga o realizar llamadas asíncronas.
// 	•	Componente `Header`: Incluye un componente `Header`, lo que sugiere que esta versión forma parte de una estructura de página más completa que incluye una cabecera.
// 	•	Simplicidad: Es ideal para prototipos o aplicaciones pequeñas donde los datos no necesitan ser dinámicos o persistentes.



// import Header from "./Header";
// import CardPizza from "./CardPizza";
// import pizzas from "../assets/pizzas";

// const Home = () => {
//   return (
//     <>
//       <Header />

//       <div className="container mt-5">
//         <div className="row">
//           {pizzas.map((pizza) => (
//             <CardPizza
//               key={pizza.id}
//               name={pizza.name}
//               price={pizza.price}
//               ingredients={pizza.ingredients}
//               img={pizza.img}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Home;