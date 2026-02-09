import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Pizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPizza = async () => {
      try {
        const res = await fetch(
          `http://localhost:8080/api/pizzas/${id}`
        );
        const data = await res.json();
        setPizza(data);
      } catch (error) {
        console.error("Error al cargar la pizza:", error);
      } finally {
        setLoading(false);
      }
    };

    getPizza();
  }, [id]); // 👈 importante

  if (loading) {
    return <p className="text-center mt-5">Cargando pizza 🍕...</p>;
  }

  if (!pizza) {
    return <p className="text-center mt-5">Pizza no encontrada 😢</p>;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={pizza.img}
            alt={pizza.name}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-6">
          <h2 className="text-capitalize">{pizza.name}</h2>
          <p>{pizza.desc}</p>

          <h5>Ingredientes:</h5>
          <ul>
            {pizza.ingredients.map((ing, index) => (
              <li key={index}>🍕 {ing}</li>
            ))}
          </ul>

          <h4 className="mt-3">
            Precio: ${pizza.price.toLocaleString("es-CL")}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Pizza;