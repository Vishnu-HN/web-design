import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>LinkedIn Clone</h2>
      <ul>
        <li><Link to="/">Feed</Link></li>
        <li><Link to="/profile/1">Profile</Link></li>
        <li><Link to="/auth">Login</Link></li>
      </ul>
    </nav>
  );
}
