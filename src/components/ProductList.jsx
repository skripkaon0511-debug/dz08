import { products } from "../products";
import { ProductItem } from "./ProductItem";

export const ProductList = () => {
  return (
    <div className="product-list">
      <h1>Каталог товаров</h1>
      <ul>
        {products.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </ul>
    </div>
  );
};
