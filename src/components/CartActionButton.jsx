import styles from "./CartActionButton.module.css";

function CartActionButton({ quantity, onAddToCart, onIncrement, onDecrement }) {
  return (
    <>
      {quantity === 0 ? (
        <button className={styles.productAddCartButton} onClick={onAddToCart}>
          <img className={styles.addCartButtonIcon} src="./images/icon-add-to-cart.svg" alt="Add to Cart Icon" />
          <span className={styles.addCartButtonText}>Add to Cart</span>
        </button>
      ) : (
        <div className={styles.productQuantityContainer}>
          <button className={styles.quantityControlButton} aria-label="Decrease Quantity" onClick={onDecrement}>
            <img className={styles.quantityControlIcon} src="./images/icon-decrement-quantity.svg" alt="" />
          </button>

          <span className={styles.quantityText}>{quantity}</span>

          <button
            className={styles.quantityControlButton}
            aria-label="Increase Quantity"
            onClick={onIncrement}
            disabled={quantity >= 10}
          >
            <img className={styles.quantityControlIcon} src="./images/icon-increment-quantity.svg" alt="" />
          </button>
        </div>
      )}
    </>
  );
}

export default CartActionButton;
