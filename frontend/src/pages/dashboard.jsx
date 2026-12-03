import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/formSchema/api";

function Dashboard() {
    const location = useLocation();
    const [userdata,setUserdata] = useState({});
    //const[count,setCount] =useState(0);
    //function displaydata(){
    //    setUserdata(location.state);
    //    console.log(userdata)
    //}
    useEffect(() => {
    setUserdata(location.state || {});
    }, [location.state]);

    const checkendpoint = async() => {
        try{
            const response = await API.get("/api/users/getUsers", {
             headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        console.log(response.data);
    }catch(error){
         console.log(error.response.data );
    }
        }
        
    return ( 
        <div>
            <>{userdata.username} {userdata.password}</>
            <button onClick={checkendpoint}> Button</button>
        </div>
     );
}

export default Dashboard;
