import { useState, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import logoUrl from "../assets/logo.png";
import searchIcon from "../assets/search_icon.png";
import profile_icon from "../assets/profile_icon.png";
import menu_icon from "../assets/menu_icon.png";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount } = useContext(ShopContext);

  return (
    <div className="flex items-center justify-between py-4 px-6 font-medium bg-gray-50 shadow-sm relative">

      {/* Left: Logo (prevent shrinking) */}
      <div className="flex items-center flex-shrink-0">
        <img src={logoUrl} alt="logo" className="h-12 w-auto object-contain" />
      </div>

      {/* Desktop Nav (hidden on small screens) */}
      <ul className="hidden sm:flex gap-10 text-gray-700">
        <li>
          <NavLink to="/" end className="hover:text-black cursor-pointer">
            HOME
          </NavLink>
        </li>
        <li>
          <NavLink to="/collection" className="hover:text-black cursor-pointer">
            COLLECTION
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="hover:text-black cursor-pointer">
            ABOUT
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="hover:text-black cursor-pointer">
            CONTACT
          </NavLink>
        </li>
      </ul>

      {/* Right: Search + Profile + Cart — VISIBLE on both mobile & desktop */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <button
          type="button"
          aria-label="Search"
          onClick={() => setShowSearch(true)}
          className="p-1 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <img src={searchIcon} alt="Search" className="w-5 h-5" />
        </button>

        {/* Profile Avatar */}
        <Link
          to="/profile"
          className="w-7 h-7 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center cursor-pointer"
        >
          <img src={profile_icon} alt="User" className="w-full h-full object-cover" />
        </Link>

        {/* Cart */}
        <Link to="/cart" className="relative cursor-pointer group">
          <img src={assets.cart_icon} alt="Cart" className="w-6 h-6 group-hover:scale-110 transition-transform" />
          {getCartCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center cart-badge hover:bg-red-600 transition-colors">
              {getCartCount()}
            </span>
          )}
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="block sm:hidden ml-2 cursor-pointer"
          onClick={() => setVisible(true)}
          aria-label="Open menu"
        >
          <img src={menu_icon} alt="menu" className="w-6 h-6" />
        </button>
      </div>

      {/* Backdrop when drawer is open */}
      {visible && (
        <div
          className="fixed inset-0 bg-black/40 z-40 cursor-pointer"
          onClick={() => setVisible(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer / Side Menu */}
      <aside
        className={`
          fixed top-0 right-0 h-full bg-white shadow-lg z-50
          transition-all duration-300 overflow-hidden
          ${visible ? "w-64" : "w-0"}
        `}
        aria-hidden={!visible}
      >

        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b">

          {/* BACK button */}
          <button
            onClick={() => setVisible(false)}
            className="text-xl cursor-pointer"
            aria-label="Back menu"
          >
            ← Back
          </button>

          {/* CLOSE button */}
          <button
            onClick={() => setVisible(false)}
            className="text-2xl cursor-pointer"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Menu Items */}
        {visible && (
          <nav className="px-6 mt-4">
            <ul className="flex flex-col gap-6 text-gray-700">

              <li className="cursor-pointer">
                <NavLink to="/" onClick={() => setVisible(false)} className="block">
                  HOME
                </NavLink>
              </li>

              <li className="cursor-pointer">
                <NavLink to="/collection" onClick={() => setVisible(false)} className="block">
                  COLLECTION
                </NavLink>
              </li>

              <li className="cursor-pointer">
                <NavLink to="/about" onClick={() => setVisible(false)} className="block">
                  ABOUT
                </NavLink>
              </li>

              <li className="cursor-pointer">
                <NavLink to="/contact" onClick={() => setVisible(false)} className="block">
                  CONTACT
                </NavLink>
              </li>

            </ul>
          
          </nav>

        )}
        
      </aside>
    </div>
  );
}
