

import "./navbar.css";

function Navbar({ user, authLoading, onLogout }) {

  return (

    <nav className="navbar">

      <a href="#/" className="navbar-logo">

        🥗 Recipe House

      </a>

      <div className="navbar-links">

        <a href="#/">Home</a>

        <a href="#/about">About</a>

        {!authLoading && !user && (

          <>

            <a href="#/login">Login</a>

            <a href="#/register">Register</a>

          </>

        )}

        {user && (

          <div className="navbar-user">

            <span>Hello, {user.name}</span>

            <button

              type="button"

              onClick={onLogout}

              className="navbar-logout"

            >

              Logout

            </button>

          </div>

        )}

      </div>

    </nav>

  );

}

export default Navbar;
