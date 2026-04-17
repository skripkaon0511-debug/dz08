import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductItem.css"

export const ProductItem = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <li className="product-item">
      <img src={product.image} alt={product.name} className="product-image"/>  
      <h3>{product.name}</h3>
      <p>Цена: {product.price}</p>
      <button onClick={() => addToCart(product)} className="add-btn">
        Добавить в корзину
      </button>
    </li>
  );
};