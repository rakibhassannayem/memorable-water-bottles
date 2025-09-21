import { use, useEffect, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./bottles.css";
import { addToCart, getCart, removeCart } from "../../../utils/localStorage";
import Cart from "../Cart/Cart";

const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  const [cart, setCart] = useState([]);
  const handleAddToCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);
    // set the id in the storage
    addToCart(bottle.id);
  };
  useEffect(() => {
    const storedCartIds = getCart();

    const storedCart = [];

    for (const id of storedCartIds) {
      const cartBottle = bottles.find((bottle) => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }
    setCart(storedCart);
  }, [bottles]);

  const handleRemoveFromCart = (id) =>{
    const remainingCart = cart.filter((bottle) => bottle.id !== id);
    setCart(remainingCart)
    removeCart(id)
    
  }

  return (
    <div>
      <h3>Bottles: {bottles.length}</h3>
      <h3>Cart: {cart.length}</h3>
      <Cart handleRemoveFromCart={handleRemoveFromCart} cart={cart}></Cart>
      <div className="bottles-container">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            handleAddToCart={handleAddToCart}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
