import styles from "./ConfirmedCartItem.module.css";

function ConfirmedCartItem({ item }) {
  return (
    <>
      <div className={styles.modalItemContainer}>
        <div className={styles.modalItemLeftContainer}>
          <img className={styles.modalItemImg} src={item.image.thumbnail} alt={item.name} />
          <div className={styles.modalItemDetailsContainer}>
            <h3 className={styles.modalItemTitle}>{item.name}</h3>
            <div className={styles.modalItemPriceContainer}>
              <span className={styles.modalItemQuantity}>{item.quantity}x</span>
              <span className={styles.modalItemSinglePrice}>@ ${item.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <span className={styles.modalItemTotalPrice}>${(item.price * item.quantity).toFixed(2)}</span>
      </div>
      <hr className={styles.modalItemDivider} />
    </>
  );
}

export default ConfirmedCartItem;
