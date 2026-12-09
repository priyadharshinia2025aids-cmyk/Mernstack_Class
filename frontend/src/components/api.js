import axios from "axios";


const API = axios.create({
    baseURL:"https://mernstack-class-4afn.vercel.app"
})
export default API;