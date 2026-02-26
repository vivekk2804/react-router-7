import { Link, NavLink, Outlet } from "react-router";
import "./Header.css";

function Collage() {
  return (
    <div className="collage" style={{ textAlign: "center" }}>
      <h1>Collage Page</h1>
      <h3>
        <Link to="/">Go to Home</Link>
      </h3>
      <NavLink className="link" to="">
        Student
      </NavLink>
      <NavLink className="link" to="department">
        Department
      </NavLink>
      <NavLink className="link" to="details">
        Details
      </NavLink>
      <Outlet />
    </div>
  );
}
export default Collage;
