import classes from "./Header.module.css";
import { useSelector, useDispatch } from "react-redux";
import { authActions } from "../store/index";

const Header = () => {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);
  const dispatch = useDispatch();

  function loginHandler(event) {
    event.preventDefault();

    dispatch(authActions.login());
  }

  return (
    <header className={classes.header}>
      <h1>Redux Auth</h1>
      {isAuth ? (
        <nav>
          <ul>
            <li>
              <a href="/">My Products</a>
            </li>
            <li>
              <a href="/">My Sales</a>
            </li>
            <li>
              <button>Logout</button>
            </li>
          </ul>
        </nav>
      ) : (
        <nav>
          <ul>
            <li>
              <button>Login</button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
