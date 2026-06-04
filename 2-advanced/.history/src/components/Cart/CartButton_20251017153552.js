import classes from "./CartButton.module.css";
import { useSelector, useDispatch } from "react-redux";
import { uiActions } from "../../store/ui-slice";

const CartButton = (props) => {
  const cartIsVisible = useSelector((state) => state.ui.cartIsVisible);
  const dispatch = useDispatch();

  function toggleCartHnadler() {
    dispatch(uiActions.toggle());
  }
  return (
    <button className={classes.button} onClick={toggleCartHnadler}>
      <span>My Cart</span>
      <span className={classes.badge}>1</span>
    </button>
  );
};

export default CartButton;
