import { Link } from "react-router";

function PageNotFound() {
  return (
    <div style={{ textAlign: "center" }}>
      <div>
        <Link to="/">Go to Home</Link>
      </div>
      <img
        style={{ width: "60%" }}
        src="https://media.istockphoto.com/id/1404059706/vector/website-page-not-found-error-404-oops-worried-robot-character-peeking-out-of-outer-space.jpg?s=2048x2048&w=is&k=20&c=YfPphceixCJdzo6R_6QnSYv2lVHcbRxsFNZ5mYs5EHo="
        alt=""
      />
    </div>
  );
}

export default PageNotFound;
