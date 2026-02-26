import { Link } from "react-router";
function Users() {
  const userData = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Cooper" },
    { id: 3, name: "John" },
    { id: 4, name: "Smith" },
    { id: 5, name: "Peter" },
    { id: 6, name: "Bruce" },
    { id: 7, name: "Tejas" },
  ];
  return (
    <div style={{ marginLeft: "20px" }}>
      <h1>User List Page</h1>
      {userData.map((user, index) => (
        <div key={index}>
          <h4>
            <Link to={"/users/" + user.id}>{user.name}</Link>
          </h4>
        </div>
      ))}

      <h1>User List Page with Name and Id</h1>
      {userData.map((user, index) => (
        <div key={index}>
          <h4>
            <Link to={"/users/" + user.id + "/" + user.name}>{user.name}</Link>
          </h4>
        </div>
      ))}
    </div>
  );
}
export default Users;
