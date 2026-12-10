
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-purple-100">

            {/* NAVBAR */}
            <nav className="bg-white shadow-md px-8 py-5 flex justify-between items-center">

                <h1 className="text-2xl font-bold text-purple-800">
                    Task Management
                </h1>

                <button
                    onClick={() => navigate("/dashboard")}
                    className="bg-purple-600 text-white px-5 py-2 rounded-lg"
                >
                    Dashboard
                </button>

            </nav>

            {/* DASHBOARD CONTENT */}
            <div className="p-8">

                <h2 className="text-3xl font-bold text-purple-900 mb-2">
                    Dashboard
                </h2>

                <p className="text-gray-600 mb-8">
                    Manage your tasks and projects here.
                </p>

                {/* DASHBOARD CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* PROJECTS */}
                    <div className="bg-white p-6 rounded-xl shadow-md">

                        <div className="text-4xl mb-4">📁</div>

                        <h3 className="text-xl font-bold text-purple-800 mb-2">
                            Projects
                        </h3>

                        <p className="text-gray-600 mb-5">
                            Create and manage your projects.
                        </p>

                        <button
                            onClick={() => navigate("/projects")}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
                        >
                            View Projects
                        </button>

                    </div>

                    {/* TASKS */}
                    <div className="bg-white p-6 rounded-xl shadow-md">

                        <div className="text-4xl mb-4">📋</div>

                        <h3 className="text-xl font-bold text-purple-800 mb-2">
                            Tasks
                        </h3>

                        <p className="text-gray-600 mb-5">
                            Manage your daily tasks.
                        </p>

                        <button
                            onClick={() => navigate("/tasks")}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
                        >
                            View Tasks
                        </button>

                    </div>

                    {/* TEAM */}
                    <div className="bg-white p-6 rounded-xl shadow-md">

                        <div className="text-4xl mb-4">👥</div>

                        <h3 className="text-xl font-bold text-purple-800 mb-2">
                            Team
                        </h3>

                        <p className="text-gray-600 mb-5">
                            Manage your team members.
                        </p>

                        <button
                            onClick={() => navigate("/team")}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
                        >
                            View Team
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
