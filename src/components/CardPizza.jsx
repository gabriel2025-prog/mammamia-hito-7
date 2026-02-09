import { Link } from "react-router-dom";

const CardPizza = ({ pizza, addToCart }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100">
        <img
          src={pizza.img}
          className="card-img-top"
          alt={pizza.name}
        />

        <div className="card-body">
          <h5 className="card-title">{pizza.name}</h5>

          <p className="card-text">
            🍕 {pizza.ingredients.join(", ")}
          </p>

          <h4>${pizza.price.toLocaleString("es-CL")}</h4>

          <div className="d-flex justify-content-between">
            <Link
              to={`/pizza/${pizza.id}`}
              className="btn btn-outline-primary"
            >
              Ver más 👀
            </Link>

            <button
              className="btn btn-primary"
              onClick={() => addToCart(pizza)}
            >
              Añadir 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;