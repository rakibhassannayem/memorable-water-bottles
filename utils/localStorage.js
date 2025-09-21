const getCartFromLocalStorage = () => {
  const storedStringCart = localStorage.getItem("cart");
  if (storedStringCart) {
    const storedCart = JSON.parse(storedStringCart);
    return storedCart;
  }
  return [];
};

const saveCartToLocalStorage = (cart) => {
  const stringifiedCart = JSON.stringify(cart);
  localStorage.setItem('cart',stringifiedCart);
};

const addToCart = (id) => {
  const cart = getCartFromLocalStorage();
  cart.push(id);
  saveCartToLocalStorage(cart);
};

const removeFromLocalStorage = id =>{
  const storedCart = getCartFromLocalStorage()
  const remainingCart = storedCart.filter(storedId => storedId !== id)
  saveCartToLocalStorage(remainingCart)

}

export { getCartFromLocalStorage as getCart, addToCart as addToCart, removeFromLocalStorage as removeCart };
