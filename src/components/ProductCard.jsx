import styles from "./ProductCard.module.css";
import CartActionButton from "./CartActionButton";

function ProductCard({ product, cart, handleAddToCart, handleIncrement, handleDecrement }) {
  const productInCart = cart.find((item) => item.name === product.name);

  const quantity = productInCart ? productInCart.quantity : 0;

  return (
    <div className={styles.productContainer}>
      <div className={styles.productImgContainer}>
        <picture>
          <source media="(max-width: 24em)" srcSet={product.image.mobile} />
          <source media="(max-width: 48em)" srcSet={product.image.tablet} />
          <img
            className={`${styles.productImg} ${quantity > 0 ? styles.productImgActive : ""}`}
            src={product.image.desktop}
            alt={product.name}
          />
        </picture>

        <CartActionButton
          quantity={quantity}
          onAddToCart={() => handleAddToCart(product)}
          onIncrement={() => handleIncrement(product)}
          onDecrement={() => handleDecrement(product)}
        />
      </div>

      <div className={styles.productDetailsContainer}>
        <span className={styles.detailsSubtitle}>{product.category}</span>
        <h2 className={styles.detailsTitle}>{product.name}</h2>
        <p className={styles.detailsPrice}>${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default ProductCard;
