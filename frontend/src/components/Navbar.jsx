import { Search, Bookmark } from "lucide-react";
import logo from "../assets/images/logo.png";
import { Link, NavLink } from "react-router-dom";

function Navbar({ endAction, onSearch, searchValue = "" }) {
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
          <Link to="/activities">Activities</Link>
          <Link to="/community">Community Page</Link>
          <Link to="/contributors">Contributors</Link>
          {endAction == null && <NavLink to="/resources" className="nav-resources">Resources</NavLink>}
        </div>

        <form
          className="search-bar"
          onSubmit={handleSearch}
        >
          <Search size={16} aria-hidden="true" />
          <input key={searchValue} name="query" aria-label="Search activities" defaultValue={searchValue} placeholder="Search..." />
          <button type="submit">Search</button>
        </form>

        {endAction ?? <Link to="/saved" className="saved-button">
          <Bookmark size={15} />
          Saved Activities
        </Link>}

      </div>
    </nav>
  );
}

export default Navbar;
