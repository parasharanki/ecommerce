import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth";
function Header() {
  const { handleLogout, isLoggedIn, isLoggedInRole ,isloginRoleIsAdmin ,isloginRoleIsUser} = useAuth();
  return (
    <header className="flex flex-row justify-between gap-6 bg-teal-100 w-full p-4">
      <h1>
        <Link to="/">Ecommerce</Link>
      </h1>
      <ul className="flex flex-row gap-6 ">
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>

        {isLoggedIn ? (
          <li>
            <Link onClick={handleLogout}>Logout</Link>
          </li>
         
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
        {isLoggedInRole && (
          <li>
            <Link to="/addproduct">AddProduct</Link>
          </li>
        )}
        {isloginRoleIsAdmin && (
          <li>
            <Link to="/addproduct">AddProduct</Link>
          </li>
        )}
        {isLoggedInRole && (
          <li>
            <Link to="/userprofile">UserProfile</Link>
          </li>
        )}
      </ul>
    </header>
  );
}

export default Header;
