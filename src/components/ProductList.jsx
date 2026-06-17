import data from "../data.json";
import styles from "./ProductList.module.css";
import ProductCard from "./ProductCard";

function ProductList({
  cart,
  handleAddToCart,
  handleIncrement,
  handleDecrement,
}) {
  return (
    <div className={styles.productGridContainer}>
      {data.map((product) => (
        <ProductCard
          key={product.name}
          product={product}
          cart={cart}
          handleAddToCart={handleAddToCart}
          handleIncrement={handleIncrement}
          handleDecrement={handleDecrement}
        />
      ))}
    </div>
  );
}

export default ProductList;
