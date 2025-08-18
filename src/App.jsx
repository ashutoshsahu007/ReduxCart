import Cart from "./components/Cart/Cart";
import Layout from "./components/Layout/Layout";
import Products from "./components/Shop/Products";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Notification from "./components/UI/Notification";
import "./App.css";
import { useDispatch } from "react-redux";
import { showNotification } from "./store/ui-slice";

let isInitial = true;

function App() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const notification = useSelector((state) => state.notification.notification);

  useEffect(() => {
    const sendCardData = async () => {
      dispatch(
        showNotification({
          status: "pending",
          title: "sending...",
          message: "Sending card data",
        })
      );
      const response = await fetch(
        "https://redux-cart-9cbbb-default-rtdb.firebaseio.com/cart.json",
        {
          method: "PUT",
          body: JSON.stringify(cart.items),
        }
      );

      if (!response.ok) {
        throw new Error("Sending Card data failed");
      }

      dispatch(
        showNotification({
          status: "success",
          title: "success...",
          message: "Sending card data succesfully !!",
        })
      );
    };

    if (isInitial) {
      isInitial = false;
      return;
    }

    sendCardData().catch((error) => {
      dispatch(
        showNotification({
          status: "error",
          title: "error...",
          message: "Sending card data failed!!!",
        })
      );
    });
  }, [cart]);

  return (
    <>
      {notification && (
        <Notification
          title={notification.title}
          message={notification.message}
          status={notification.status}
        />
      )}

      <Layout>
        {cart.visible && <Cart />}
        <Products />
      </Layout>
    </>
  );
}

export default App;
