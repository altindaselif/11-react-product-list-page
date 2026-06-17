import styles from "./CartItem.module.css";

function CartItem({ item, onRemoveItem }) {
  return (
    <>
      <div className={styles.cartItemContainer}>
        <div className={styles.cartItemDetailsContainer}>
          <h3 className={styles.cartItemTitle}>{item.name}</h3>
          <div className={styles.cartItemPriceContainer}>
            <span className={styles.cartItemQuantity}>{item.quantity}x</span>
            <span className={styles.cartItemSinglePrice}>@ ${item.price.toFixed(2)}</span>
            <span className={styles.cartItemTotalPrice}>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>
        <button
          className={styles.cartItemRemoveButton}
          aria-label="Remove Item"
          onClick={() => onRemoveItem(item.name)}
        >
          <img src="./images/icon-remove-item.svg" alt="" />
        </button>
      </div>
      <hr className={styles.cartItemDivider} />
    </>
  );
}

export default CartItem;
