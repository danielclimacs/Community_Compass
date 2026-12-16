import { Search, Bookmark } from "lucide-react";
import logo from "../assets/images/logo.png";
import { Link } from "react-router-dom";

function Navbar() {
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
        </div>

        <form
          className="search-bar"
          onSubmit={(e) => e.preventDefault()}
        >
          <Search size={16} />
          <input placeholder="Search..." />
          <button type="submit">Search</button>
        </form>

        <Link to="/saved" className="saved-button">
          <Bookmark size={15} />
          Saved Activities
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
