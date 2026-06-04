import classes from './CartButton.module.css';
import { useSelector, useDispatch } from 'react-redux';

const CartButton = (props) => {
  const cartIsVisible = useSelector(state => state.ui.cartIsVisible)
  const dispatch = useDispatch()
  function toggleCartHnadler(){

  }
  return (
    <button className={classes.button} onClick={}>
      <span>My Cart</span>
      <span className={classes.badge}>1</span>
    </button>
  );
};

export default CartButton;
