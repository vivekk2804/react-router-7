import { NavLink, Outlet } from "react-router";
import "./Header.css";
function Header() {
  return (
    <div>
      <div className="header">
        <div>
          <NavLink
            className={({ isActive }) =>
              isActive ? "custom-active Navlink" : "NavLink"
            }
          >
            <h2>Logo</h2>
          </NavLink>
        </div>
        <div>
          <ul>
            <li>
              <NavLink className="NavLink" to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/in/user/login">
                Login
              </NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/in/user/about">
                About
              </NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/collage">
                Collage
              </NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/users">
                Users
              </NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/users/list">
                List
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default Header;
