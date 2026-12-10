
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "./pages/login";
import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Team from "./pages/team";
import Clients from "./pages/clients";
import Dashboard from "./pages/dashboard";
import Calender from "./pages/calender";
import Settings from "./pages/settings";
import Register from "./pages/register";

import Admin from "./pages/Admin/adminlayout";
import AdminUserdetails from "./pages/Admin/userdetails";
import AdminDashboard from "./pages/Admin/dashboard";
import AdminSettings from "./pages/Admin/settings";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* USER ROUTES */}
                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/projects" element={<Projects />} />

                <Route path="/tasks" element={<Tasks />} />

                <Route path="/team" element={<Team />} />

                <Route path="/clients" element={<Clients />} />

                <Route path="/calender" element={<Calender />} />

                <Route path="/settings" element={<Settings />} />

                {/* ADMIN ROUTES */}
                <Route path="/admin" element={<Admin />}>

                    <Route
                        path="admindashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="userdetails"
                        element={<AdminUserdetails />}
                    />

                    <Route
                        path="AdminSettings"
                        element={<AdminSettings />}
                    />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
