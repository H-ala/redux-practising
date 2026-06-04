import Counter from "./components/Counter";
import Header from "./components/Header";
import Auth from "./components/Auth";
import UserProfile from "./components/UserProfile";
import { useSelector } from "react-redux";

const slm = <Auth />;
if (isAuthenticated) {
  slm = <UserProfile />;
}
function App() {
  useSelector((state) => state.auth.isAuthenticated);
  return (
    <>
      <Header />
      {slm}
      <Counter />
    </>
  );
}

export default App;
