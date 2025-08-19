import { showNotification } from "./ui-slice";
import { replaceCart } from "./cartSlice";

export const fetchCartData = () => {
  return async (dispatch) => {
    const fetchData = async () => {
      const response = await fetch(
        "https://redux-cart-9cbbb-default-rtdb.firebaseio.com/cart.json"
      );
      if (!response.ok) {
        throw new Error("Could not fetch cart data !!!");
      }
      const data = await response.json();
      return data;
    };

    try {
      const data = await fetchData();

      dispatch(
        replaceCart({
          items: data.items || [],
          totalQuantity: data.totalQuantity,
        })
      );
    } catch (error) {
      dispatch(
        showNotification({
          status: "error",
          title: "error...",
          message: "Fetching card data failed!!!",
        })
      );
    }
  };
};

export const sendCartData = (cartData) => {
  return async (dispatch) => {
    dispatch(
      showNotification({
        status: "pending",
        title: "sending...",
        message: "Sending card data",
      })
    );

    const sendRequest = async () => {
      const response = await fetch(
        "https://redux-cart-9cbbb-default-rtdb.firebaseio.com/cart.json",
        {
          method: "PUT",
          body: JSON.stringify({
            items: cartData.items,
            totalQuantity: cartData.totalQuantity,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Sending Card data failed");
      }
    };

    try {
      await sendRequest();
      dispatch(
        showNotification({
          status: "success",
          title: "success...",
          message: "Sending card data succesfully !!",
        })
      );
    } catch (error) {
      dispatch(
        showNotification({
          status: "error",
          title: "error...",
          message: "Sending card data failed!!!",
        })
      );
    }
  };
};
