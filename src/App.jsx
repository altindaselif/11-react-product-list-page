import styles from "./App.module.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import OrderConfirmationModal from "./components/OrderConfirmationModal";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddToCart = (product) => {
    if (cart.some((item) => item.name === product.name)) return;

    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const handleIncrement = (product) => {
    setCart(
      cart.map((item) => (item.name === product.name ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item)),
    );
  };

  const handleDecrement = (product) => {
    setCart(
      cart
        .map((item) => (item.name === product.name ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productName) => {
    setCart(cart.filter((item) => item.name !== productName));
  };

  const handleConfirmOrder = () => {
    setIsModalOpen(true);
  };

  const handleStartNewOrder = () => {
    setCart([]);
    setIsModalOpen(false);
  };

  return (
    <>
      <main className={styles.mainContainer}>
        <section className={styles.productMainContainer}>
          <h1 className={styles.productTitle}>Desserts</h1>
          <ProductList
            cart={cart}
            handleAddToCart={handleAddToCart}
            handleIncrement={handleIncrement}
            handleDecrement={handleDecrement}
          />
        </section>
        <Cart cart={cart} handleRemoveItem={handleRemoveItem} onConfirmOrder={handleConfirmOrder} />
      </main>
      {isModalOpen && <OrderConfirmationModal cart={cart} onStartNewOrder={handleStartNewOrder} />}
    </>
  );
}

export default App;
