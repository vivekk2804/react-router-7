import { Route, Routes, Link } from "react-router";
import About from "./About";
import Home from "./Home";
import Login from "./Login";
import Header from "./Header";
import PageNotFound from "./PageNotFound";
import Collage from "./Collage";
import Student from "./Student";
import Department from "./Department";
import Details from "./Details";
import Users from "./User";
import UserDetails from "./UserDetails";

function App() {
  return (
    <>
      {/* <Header /> */}
      <Routes>
        <Route element={<Header />}>
          <Route path="/" element={<Home />} />
          <Route path="/users/list?" element={<Users />} />
          <Route path="/users/:id/:name?" element={<UserDetails />} />

          <Route path="in">
            <Route path="/in/user">
              <Route path="/in/user/about" element={<About />} />
              <Route path="/in/user/login" element={<Login />} />
            </Route>
          </Route>
        </Route>

        <Route path="/collage" element={<Collage />}>
          <Route index element={<Student />} />
          {/*show deafult page using index  */}
          <Route path="department" element={<Department />} />
          <Route path="details" element={<Details />} />
        </Route>
        <Route path="/*" element={<PageNotFound />} />
        {/* <Route path="/*" element={<Login />} /> */}
      </Routes>
    </>
  );
}

export default App;
