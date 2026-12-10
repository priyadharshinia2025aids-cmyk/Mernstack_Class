
import { useEffect, useState } from "react";
import API from "../components/formSchema/api";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // GET TASKS
    const getTasks = async () => {
        try {
            const response = await API.get("/api/tasks/get", config);

            if (response.data.success) {
                setTasks(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // ADD TASK
    const addTask = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/api/tasks/add",
                { title, description, dueDate },
                config
            );

            if (response.data.success) {
                alert("Task added successfully");

                setTitle("");
                setDescription("");
                setDueDate("");

                getTasks();
            }

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    // EDIT TASK
    const editTask = (task) => {
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description || "");
        setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
    };

    // UPDATE TASK
    const updateTask = async (e) => {
        e.preventDefault();

        try {
            const response = await API.patch(
                "/api/tasks/update",
                {
                    id: editId,
                    title,
                    description,
                    dueDate
                },
                config
            );

            if (response.data.success) {
                alert("Task updated successfully");

                setEditId(null);
                setTitle("");
                setDescription("");
                setDueDate("");

                getTasks();
            }

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    // DELETE TASK
    const deleteTask = async (id) => {
        try {
            const response = await API.delete(
                "/api/tasks/delete",
                {
                    ...config,
                    data: { id }
                }
            );

            if (response.data.success) {
                alert("Task deleted successfully");
                getTasks();
            }

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    // TOGGLE COMPLETED
    const toggleTask = async (task) => {
        try {
            const response = await API.patch(
                "/api/tasks/update",
                {
                    id: task._id,
                    title: task.title,
                    description: task.description,
                    dueDate: task.dueDate,
                    completed: !task.completed
                },
                config
            );

            if (response.data.success) {
                getTasks();
            }

        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="min-h-screen bg-purple-100 px-4 py-10">

            <div className="mx-auto max-w-2xl">

                <h1 className="mb-8 text-center text-3xl font-bold text-purple-800">
                    My To-Do List
                </h1>

                {/* TASK FORM */}
                <form
                    onSubmit={editId ? updateTask : addTask}
                    className="mb-8 rounded-xl bg-white p-6 shadow-md"
                >

                    <h2 className="mb-5 text-xl font-semibold text-purple-800">
                        {editId ? "Update Task" : "Add New Task"}
                    </h2>

                    <input
                        type="text"
                        placeholder="Enter task title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="mb-4 w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                    <textarea
                        placeholder="Enter task description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                        className="mb-4 w-full resize-none rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                    {/* DUE DATE */}
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="mb-4 w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="rounded-lg bg-purple-600 px-5 py-3 font-medium text-white hover:bg-purple-700"
                        >
                            {editId ? "Update Task" : "Add Task"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    setTitle("");
                                    setDescription("");
                                    setDueDate("");
                                }}
                                className="rounded-lg bg-gray-500 px-5 py-3 font-medium text-white hover:bg-gray-600"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>

                {/* TASK LIST */}
                <div className="rounded-xl bg-white p-6 shadow-md">

                    <h2 className="mb-5 text-xl font-semibold text-purple-800">
                        My Tasks ({tasks.length})
                    </h2>

                    {tasks.length === 0 ? (
                        <p className="py-6 text-center text-gray-500">
                            No tasks found. Add your first task!
                        </p>
                    ) : (

                        <div className="space-y-4">

                            {tasks.map((task) => (

                                <div
                                    key={task._id}
                                    className="rounded-lg border border-purple-100 p-4"
                                >

                                    <div className="mb-3">

                                        <h3 className={`text-lg font-semibold ${
                                            task.completed
                                                ? "text-gray-400 line-through"
                                                : "text-purple-900"
                                        }`}>
                                            {task.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-600">
                                            {task.description}
                                        </p>

                                        <p className="mt-2 text-sm text-purple-600">
                                            Created: {new Date(task.createdAt).toLocaleDateString("en-IN")}
                                        </p>

                                        {task.dueDate && (
                                            <p className="mt-1 text-sm font-medium text-purple-700">
                                                Due Date: {new Date(task.dueDate).toLocaleDateString("en-IN")}
                                            </p>
                                        )}

                                        <p className={`mt-2 text-sm font-medium ${
                                            task.completed
                                                ? "text-green-600"
                                                : "text-orange-500"
                                        }`}>
                                            {task.completed ? "Completed" : "Pending"}
                                        </p>

                                    </div>

                                    <div className="flex flex-wrap gap-2">

                                        <button
                                            onClick={() => toggleTask(task)}
                                            className="rounded-md bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700"
                                        >
                                            {task.completed ? "Undo" : "Complete"}
                                        </button>

                                        <button
                                            onClick={() => editTask(task)}
                                            className="rounded-md bg-yellow-500 px-3 py-2 text-sm text-white hover:bg-yellow-600"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteTask(task._id)}
                                            className="rounded-md bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default Tasks;
