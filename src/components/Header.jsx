import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductItem.css"

export const Header = () => {
  const { cartItems } = useContext(CartContext);

  return (    
      <div className="cart">
        Корзина: {cartItems.length} товаров
      </div>    
  );
};
