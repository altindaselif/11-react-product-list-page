import styles from "./Cart.module.css";
import CartItem from "./CartItem";

function Cart({ cart, handleRemoveItem, onConfirmOrder }) {
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <aside className={styles.cartContainer}>
      <h2 className={styles.cartTitle}>Your Cart ({totalQuantity})</h2>
      {cart.length === 0 ? (
        <div className={styles.cartEmptyContainer}>
          <img className={styles.cartEmptyImg} src="./images/illustration-empty-cart.svg" alt="Empty Cart Icon" />
          <p className={styles.cartEmptyText}>Your added items will appear here</p>
        </div>
      ) : (
        <div className={styles.cartFilledContainer}>
          <div className={styles.cartItemsContainer}>
            {cart.map((item) => (
              <CartItem key={item.name} item={item} onRemoveItem={handleRemoveItem} />
            ))}
          </div>

          <div className={styles.cartTotalContainer}>
            <p className={styles.cartTotalText}>Order Total</p>
            <p className={styles.cartTotalPrice}>${totalPrice.toFixed(2)}</p>
          </div>

          <div className={styles.carbonNeutralContainer}>
            <img className={styles.carbonNeutralImg} src="./images/icon-carbon-neutral.svg" alt="" />
            <p className={styles.carbonNeutralText}>
              This is a <strong>carbon-neutral</strong> delivery
            </p>
          </div>

          <button className={styles.confirmOrderButton} onClick={onConfirmOrder}>
            Confirm Order
          </button>
        </div>
      )}
    </aside>
  );
}

export default Cart;
