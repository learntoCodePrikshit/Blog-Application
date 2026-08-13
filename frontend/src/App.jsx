import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import { useEffect } from "react";
import { useContext } from "react";
import UserContext from "./UserContext";
import axios from "axios";
import UserDashboard from "./pages/UserDashboard";
import CreateBlog from "./pages/createBlog";
import UpdateBlog from "./pages/UpdateBlog";
function App() {

  const {login,user} = useContext(UserContext)


  let token = localStorage.getItem("token")
  useEffect(() => {
  
    if(token){
      axios.get("http://localhost:3000/user/verifyToken", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).then((response) => {
        login(response.data.user);
      }).catch((error) => {
        console.log(error);
      });
    }
  
  }, []);



  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/create-blog" element={user ? <CreateBlog /> : <Login />} />
      <Route path="/update-blog" element={user ? <UpdateBlog /> : <Login />} />
      <Route path="/dashboard" element={user ? <UserDashboard /> : <Login />} />
      {/* <Route path="/home" element={<Home />} /> */}
    </Routes>
  );
}

export default App;