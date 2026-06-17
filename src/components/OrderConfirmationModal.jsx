import styles from "./OrderConfirmationModal.module.css";
import ConfirmedCartItem from "./ConfirmedCartItem";

function OrderConfirmationModal({ cart, onStartNewOrder }) {
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContainer}>
        <div className={styles.modalHeaderContainer}>
          <img className={styles.modalSuccessIcon} src="./images/icon-order-confirmed.svg" alt="" />
          <h2 className={styles.modalTitle}>Order Confirmed</h2>
          <p className={styles.modalSubtitle}>We hope you enjoy your food!</p>
        </div>

        <div className={styles.modalOrderContainer}>
          <div className={styles.modalItemsContainer}>
            {cart.map((item) => (
              <ConfirmedCartItem key={item.name} item={item} />
            ))}
          </div>

          <div className={styles.modalTotalContainer}>
            <p className={styles.modalTotalText}>Order Total</p>
            <p className={styles.modalTotalPrice}>${totalPrice.toFixed(2)}</p>
          </div>
        </div>

        <button className={styles.modalNewOrderButton} onClick={onStartNewOrder}>
          Start New Order
        </button>
      </div>
    </div>
  );
}

export default OrderConfirmationModal;
