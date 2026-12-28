
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/Auth";
import { useCart } from "../contexts/Cart";

import { IoLogOutOutline, IoMenu, IoClose } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";

import "../styles/Header.css";

function Header() {
  const {
    handleLogout,
    isLoggedIn,
    isLoggedInRole,
  } = useAuth();

  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function logout() {
    handleLogout();
    closeMenu();
  }

  return (
    <header className="main-header">

      {/* Logo */}
      <div className="header-logo">
        <Link to="/" onClick={closeMenu}>
          <span>ECOMMERCE</span> STORE
        </Link>
      </div>

      {/* Mobile Menu Icon */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <IoClose /> : <IoMenu />}
      </button>

      {/* Navigation */}
      <nav className={`header-nav ${menuOpen ? "active" : ""}`}>

        <ul className="header-nav-list">

          <li>
            <Link to="/" onClick={closeMenu}>Home</Link>
          </li>

          <li>
            <Link to="/about" onClick={closeMenu}>About</Link>
          </li>

          <li>
            <Link to="/cart" onClick={closeMenu} className="header-cart">
              <FaCartShopping />

              {cart > 0 && (
                <span className="cart-count">{cart}</span>
              )}
            </Link>
          </li>

          {/* Logged In User */}
          {isLoggedIn ? (
            <>
              {isLoggedInRole === "user" && (
                <li>
                  <Link to="/userprofile" onClick={closeMenu}>
                    My Account
                  </Link>
                </li>
              )}

              {isLoggedInRole === "admin" && (
                <>
                  <li>
                    <Link to="/addproduct" onClick={closeMenu}>
                      Add Product
                    </Link>
                  </li>

                  <li>
                    <Link to="/admin/addcategory" onClick={closeMenu}>
                      Add Category
                    </Link>
                  </li>
                </>
              )}

              <li>
                <button className="header-logout" onClick={logout}>
                  Logout
                  <IoLogOutOutline />
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className="header-login" onClick={closeMenu}>
                Login
              </Link>
            </li>
          )}

        </ul>
      </nav>
    </header>
  );
}

export default Header;
