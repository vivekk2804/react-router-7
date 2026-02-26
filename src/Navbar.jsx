import { Link } from "react-router";
function Navbar() {
  return (
    <div>
      <Link to="/">
        <h1>Home Page</h1>
      </Link>
      <Link to="/about">
        <h1>About Page</h1>
      </Link>
      <Link to="/login">
        <h1>Login Page</h1>
      </Link>
    </div>
  );
}

export default Navbar;
