import { Link, useParams } from "react-router";

function UserDetails() {
  const params = useParams();
  console.log(params.id);
  return (
    <div style={{ marginLeft: 20 }}>
      <h1>User Details Page</h1>
      <h2>User Id is: {params.id}</h2>
      <h3>
        <Link className="list" to="/users">
          Back
        </Link>
      </h3>
    </div>
  );
}
export default UserDetails;
