// context/CartContext.js

import { createContext, useContext } from "react";
import usePersistedState from "./UsePersistedState";


const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = usePersistedState("cart", []);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);