import classes from "./ProductItem.module.css";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../store/cartSlice";

const ProductItem = ({ title, price, description, id }) => {
  const dispatch = useDispatch();

  const addToCartHandler = () => {
    dispatch(addItemToCart({ id, title, price }));
  };

  return (
    <li className={classes.item}>
      <div className={classes.content}>
        <h3>{title}</h3>
        <p className={classes.description}>{description}</p>
        <div className={classes.footer}>
          <span className={classes.price}>${price.toFixed(2)}</span>
          <button className={classes.button} onClick={addToCartHandler}>
            Add to Cart
          </button>
        </div>
      </div>
    </li>
  );
};

export default ProductItem;
