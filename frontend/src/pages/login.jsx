import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import API from "../components/formSchema/api.js";
import {jwtDecode} from "jwt-decode"
import Admin from "./Admin/adminlayout.jsx";

function Login() {
  {/*const[email,setEmail] = useState('');
  const[pass,setPass]= useState('');*/}
  const location = useLocation();
  const registerdata = location.state;
  const navigate = useNavigate();
  const [logindata, setlogindata] = useState({
    email: "",
    password: ""
});
  //function handlesubmit(e){
  //e.preventDefault();
  // console.log("Login page",logindata)
  //   const registerdata=location.state
  //   console.log("Register", registerdata)
  //  if(logindata.username===registerdata.name && logindata.password===registerdata.password){
  //    console.log("if success")
  //    navigate("/dashboard",{
  //      state:logindata
  //    });

  //   }else{
  //    console.log("Inpust must valid");
  //   }
     
  //}
  function handlechange(e){
    e.preventDefault()
    setlogindata({
      ...logindata,
      [e.target.name]:e.target.value
  });
  }
  const handlesubmit = async (event) => {
    event.preventDefault();
    try{
      const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){
        
        localStorage.setItem("token", response.data.token)
        const decode = jwtDecode(response.data.token)
        console.log(decode)
        if(decode.role==="admin"){
          alert("");
          navigate("/admin/admindashboard", {state: response.data.user})
        }else{
          alert("login success");
          navigate("/dashboard", {state: response.data.user})
        }

        }
        
        
    } catch(error){
      console.log(error.response.data);
    }
  };
  return (
    <div>

     <form onSubmit={handlesubmit}>
       <input
        type="email"
        required
        placeholder="Enter your email"
        name="email"
        onChange={handlechange}
      />

      <input
        type="password"
        required
        placeholder="Enter your password"
        name="password"
        onChange={handlechange}
        
      />
      <button type="submit" >Submit</button>
     </form>
    </div>
  );
}

export default Login;