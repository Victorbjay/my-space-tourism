import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      <header className="primary-header flex">
        <div>
          <img
            src="/assets/shared/logo.svg"
            alt="Space tourism logo"
            className="logo"
          />
        </div>

        {/* --- BTN --- */}
        <button
          className="mobile-nav-toggle"
          aria-controls="primary-navigation"
          aria-expanded={isNavOpen}
          onClick={() => setIsNavOpen(!isNavOpen)} // One button now toggles the state
        >
          {isNavOpen ? (
            <img
              src="/assets/shared/icon-close.svg"
              alt="Close menu"
              className="icon-close"
            />
          ) : (
            <img
              src="/assets/shared/icon-hamburger.svg"
              alt="Open menu"
              className="icon-hamburger"
            />
          )}
          <span className="sr-only">Menu</span>
        </button>
        {/* --- END OF HAMBURGER LOGIC --- */}

        <nav>
          {/* The close button is no longer needed inside the nav */}
          <ul
            id="primary-navigation"
            data-visible={isNavOpen}
            className="primary-navigation underline-indicators flex"
          >
            <li>
              <NavLink
                to="/"
                className="ff-sans-cond uppercase text-white letter-spacing-2"
              >
                <span aria-hidden="true">00</span>Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/destination"
                className="ff-sans-cond uppercase text-white letter-spacing-2"
              >
                <span aria-hidden="true">01</span>Destination
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/crew"
                className="ff-sans-cond uppercase text-white letter-spacing-2"
              >
                <span aria-hidden="true">02</span>Crew
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/technology"
                className="ff-sans-cond uppercase text-white letter-spacing-2"
              >
                <span aria-hidden="true">03</span>Technology
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Header;
