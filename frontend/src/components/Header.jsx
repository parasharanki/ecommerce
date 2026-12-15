import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth";
function Header() {
  const {handleLogout,isLoggedIn} = useAuth();
  return (
    <header >
      <h1>
        <Link to="/">Ecommerce</Link>
      </h1>
      <ul class="flex flex-row items-center justify-between gap-6 bg-teal-50 w-full p-4"  >
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
        
        {isLoggedIn ?(
          <li>
          <Link onClick={handleLogout}>Logout</Link>
        </li>
        ) 
        :(
        <li>
          <Link to="/login">Login</Link>
        </li>)}
     
       
         <li>
          <Link to="/addproduct">AddProduct</Link>
        </li>
         
      </ul>
    </header>
  );
}

export default Header;
