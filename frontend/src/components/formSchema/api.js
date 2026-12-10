import axios from "axios";


const API = axios.create({
    //baseURL:"https://mernstack-class-4afn.vercel.app",
    baseURL:"http://localhost:500",
})
export default API;