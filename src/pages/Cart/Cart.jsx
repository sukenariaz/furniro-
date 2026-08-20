import { Link } from "react-router-dom";
import PageBanner from "../../components/PageBanner/PageBanner";
import CartItem from "../../components/CartItem/CartItem";
import CartSummary from "../../components/CartSummary/CartSummary";
import { useCart } from "../../hooks/useCart";
import styles from "./Cart.module.css";

const Cart = () => {
  const { items, subtotal } = useCart();

  return (
    <>
      <PageBanner title="Cart" breadcrumb={["Home", "Cart"]} />

      <section className={`container ${styles.cartSection}`}>
        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>Your cart is currently empty.</p>
            <Link to="/shop" className={styles.shopBtn}>
              Return To Shop
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            <div className={styles.table}>
              <div className={styles.tableHead}>
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
                <span></span>
              </div>

              {items.map((item) => (
                <CartItem key={item.lineId} item={item} />
              ))}
            </div>

            <CartSummary subtotal={subtotal} />
          </div>
        )}
      </section>
    </>
  );
};

export default Cart;
