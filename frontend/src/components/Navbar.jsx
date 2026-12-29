import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Campus Lost & Found</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/report">Report Item</Link>
        <Link to="/browse">Browse Items</Link>
      </div>
    </nav>
  );
}

export default Navbar;
