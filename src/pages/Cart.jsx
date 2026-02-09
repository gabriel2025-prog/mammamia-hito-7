import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, increase, decrease, remove, getTotal } =
    useContext(CartContext);
  const { token } = useContext(UserContext);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">🛒 Detalle del pedido</h2>

      {cart.length === 0 && <p>No hay productos en el carrito</p>}

      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex justify-content-between align-items-center mb-3"
        >
          <div className="d-flex align-items-center gap-3">
            <img src={item.img} alt={item.name} width="60" />
            <span>{item.name}</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span>${item.price.toLocaleString("es-CL")}</span>

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => decrease(item.id)}
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => increase(item.id)}
            >
              +
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => remove(item.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}

      <hr />

      <h4>Total: ${getTotal().toLocaleString("es-CL")}</h4>

      <button className="btn btn-success mt-3" disabled={!token}>
        Ir a pagar
      </button>
    </div>
  );
};

export default Cart;
