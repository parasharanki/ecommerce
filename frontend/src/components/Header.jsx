import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth";
import { useCart } from "../contexts/Cart";
import { IoLogOutOutline } from "react-icons/io5";

function Header() {
  const { handleLogout, isLoggedIn, isLoggedInRole } = useAuth();
  const { cart } = useCart();

  return (
    <header className="flex flex-row items-center justify-between gap-6 bg-teal-100 w-full py-4 px-10">
      <h1 className="text-2xl font-bold">
        <Link to={isLoggedInRole === "admin" ? "/admin" : "/"}>Ecommerce</Link>
      </h1>
      <ul className="flex flex-row gap-6 ">
        {isLoggedInRole === "admin" ? <li><Link to="/">Visit Site</Link></li> : ""}
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/cart" className="relative">
            Cart{" "}
            <span className="absolute h-5 w-5 flex justify-center items-center rounded-[50%] bg-amber-700 text-white -top-1.25 -right-5">
              {cart.length}
            </span>
          </Link>
        </li>

        {isLoggedIn ? (
          isLoggedInRole === "user" ? (
            <>
              <li>
                <Link to="/userprofile">UserProfile</Link>
              </li>
              <li className="cursor-pointer" onClick={handleLogout}>
                Logout <IoLogOutOutline className="inline-block" />
              </li>
            </>
          ) : isLoggedInRole === "admin" ? (
            <>
              <li>
                <Link to="/admin">Admin Home</Link>
              </li>
              <li className="cursor-pointer" onClick={handleLogout}>
                Logout <IoLogOutOutline className="inline-block" />
              </li>
            </>
          ) : null
        ) : (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
      </ul>
    </header>
  );
}

export default Header;
