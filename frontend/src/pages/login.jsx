
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../components/formSchema/api.js";
import { jwtDecode } from "jwt-decode";

function Login() {
    const location = useLocation();
    const registerdata = location.state;
    const navigate = useNavigate();

    const [logindata, setlogindata] = useState({
        email: "",
        password: ""
    });

    function handlechange(e) {
        setlogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const handlesubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await API.post("/api/auth/login", logindata);

            if (response.data.success === true) {

                localStorage.setItem("token", response.data.token);

                const decode = jwtDecode(response.data.token);
                console.log(decode);

                if (decode.role === "admin") {
                    navigate("/admin/admindashboard", {
                        state: response.data.user
                    });
                } else {
                    alert("Login success");

                    navigate("/dashboard", {
                        state: response.data.user
                    });
                }
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-purple-100 px-4">

            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">

                <h1 className="mb-2 text-center text-3xl font-bold text-purple-800">
                    Welcome Back!
                </h1>

                <p className="mb-8 text-center text-gray-500">
                    Login to your account
                </p>

                <form onSubmit={handlesubmit}>

                    <div className="mb-5">
                        <label className="mb-2 block font-medium text-gray-700">
                            Email
                        </label>

                        <input
                            type="email"
                            required
                            placeholder="Enter your email"
                            name="email"
                            value={logindata.email}
                            onChange={handlechange}
                            className="w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="mb-2 block font-medium text-gray-700">
                            Password
                        </label>

                        <input
                            type="password"
                            required
                            placeholder="Enter your password"
                            name="password"
                            value={logindata.password}
                            onChange={handlechange}
                            className="w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;
