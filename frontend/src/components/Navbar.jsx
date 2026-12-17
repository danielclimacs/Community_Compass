import { Search, Bookmark, LogOut } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import logo from "../assets/images/logo.png";
import { Link, NavLink } from "react-router-dom";

function Navbar({ endAction, onSearch, searchValue = "" }) {
  const { user, isAdmin, isOrganiser, logout } = useAuth();

  function handleSearch(event) {
    event.preventDefault();
    onSearch?.(new FormData(event.currentTarget).get("query").trim());
  }

  return (
    <nav className="navbar">
      <div className="nav-inner">

        <Link to="/" className="logo">
          <img src={logo} alt="Community Compass" />
        </Link>

        <div className="nav-links">
          <NavLink to="/activities">Activities</NavLink>
          <NavLink to="/community">Community Page</NavLink>
          <NavLink to="/contributors">Contributors</NavLink>
          {!endAction && isAdmin && <Link to="/admin">Admin</Link>}
          {!endAction && isOrganiser && <Link to="/organiser">Organiser</Link>}
        </div>

        <form
          className="search-bar"
          onSubmit={handleSearch}
        >
          <Search size={16} aria-hidden="true" />
          <input key={searchValue} name="query" aria-label="Search activities" defaultValue={searchValue} placeholder="Search..." />
          <button type="submit">Search</button>
        </form>

        <div className="nav-actions">
          {endAction ?? <Link to="/saved" className="saved-button">
            <Bookmark size={15} aria-hidden="true" />
            Saved Activities
          </Link>}
          {user ? (
            <button type="button" className="primary-button"
              onClick={logout} aria-label={`Sign out ${user.email}`} title="Sign out">
              <LogOut size={18} aria-hidden="true" />
            </button>
          ) : <Link className="primary-button" to="/login">Sign In</Link>}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
