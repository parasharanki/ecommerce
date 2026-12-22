import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth";
import { IoLogOutOutline } from "react-icons/io5";
import { useCart } from '../contexts/Cart';
import { FaCartArrowDown } from "react-icons/fa6";
function Header() {
  const {
    handleLogout,
    isLoggedIn,
    isLoggedInRole,
    isloginRoleIsAdmin,
   
  } = useAuth();
 const { cart } = useCart();
  return (
    <header className="flex flex-row items-center justify-between gap-6 bg-teal-100 w-full p-4">
      <h1>
        <Link to="/">Ecommerce</Link>
      </h1>
      <ul className="flex flex-row gap-6 ">
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/cart">
          <div className="flex items-center gap-2">
              <FaCartArrowDown />
             {cart > 0 && (
  <span>
    {cart}
  </span>
)}

          </div>
          
          </Link>
        </li>

        {/* {isLoggedIn ? (

          isLoggedInRole === "user" ? (
            <>
            <li>
            <Link onClick={handleLogout}>Logout</Link>
          </li>
           <li>
            <Link onClick={handleLogout}>Logout</Link>
          </li>
            </>
         
        ) : isLoggedInRole === "admin" ? (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}
        {isLoggedInRole && (
          <li>
            <Link to="/userprofile">UserProfile</Link>
          </li>
        )}
        {isloginRoleIsAdmin && (
          <li>
            <Link to="/addproduct">AddProduct</Link>
          </li>
        )} */}
        {isLoggedIn ? (
  isLoggedInRole === "user" ? (
    <>
      <li>
        <div className="flex items-center gap-2">
        <button onClick={handleLogout}>Logout
          
        </button>
         <IoLogOutOutline />
        </div>
      </li>
      <li>
        <Link to="/userprofile">UserProfile</Link>
      </li>
    </>
  ) : isLoggedInRole === "admin" ? (
    <>
      <li>
        <button onClick={handleLogout}>Logout</button>
      </li>
      <li>
        <Link to="/addproduct">AddProduct</Link>
      </li>
       <li>
        <Link to="/admin/addcategory">AddCategory</Link>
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
