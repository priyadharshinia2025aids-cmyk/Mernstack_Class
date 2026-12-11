
import { useEffect, useState } from "react";
import API from "../components/formSchema/api";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [teamMembers, setTeamMembers] = useState([]);
    const [selectedMembers, setSelectedMembers] = useState([]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [startDate, setStartDate] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // GET PROJECTS
    const getProjects = async () => {
        try {
            const response = await API.get(
                "/api/projects/get",
                config
            );

            if (response.data.success) {
                setProjects(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    };

    // GET TEAM MEMBERS
    const getTeamMembers = async () => {
        try {
            const response = await API.get(
                "/api/team/get",
                config
            );

            if (response.data.success) {
                setTeamMembers(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        getProjects();
        getTeamMembers();
    }, []);

    // SELECT / DESELECT TEAM MEMBER
    const handleMemberSelect = (id) => {
        setSelectedMembers((previous) =>
            previous.includes(id)
                ? previous.filter((memberId) => memberId !== id)
                : [...previous, id]
        );
    };

    // RESET FORM
    const resetForm = () => {
        setName("");
        setDescription("");
        setStartDate("");
        setDueDate("");
        setSelectedMembers([]);
        setEditId(null);
    };

    // ADD / UPDATE PROJECT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const projectData = {
                name,
                description,
                startDate,
                dueDate,
                teamMembers: selectedMembers
            };

            if (editId) {

                const response = await API.patch(
                    "/api/projects/update",
                    {
                        id: editId,
                        ...projectData
                    },
                    config
                );

                alert(response.data.message);

            } else {

                const response = await API.post(
                    "/api/projects/add",
                    projectData,
                    config
                );

                alert(response.data.message);
            }

            resetForm();
            getProjects();

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // EDIT PROJECT
    const editProject = (project) => {

        setEditId(project._id);
        setName(project.name);
        setDescription(project.description || "");

        setStartDate(
            project.startDate
                ? project.startDate.split("T")[0]
                : ""
        );

        setDueDate(
            project.dueDate
                ? project.dueDate.split("T")[0]
                : ""
        );

        setSelectedMembers(
            (project.teamMembers || []).map((member) =>
                typeof member === "object" ? member._id : member
            )
        );
    };

    // DELETE PROJECT
    const deleteProject = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {

            const response = await API.delete(
                "/api/projects/delete",
                {
                    ...config,
                    data: { id }
                }
            );

            alert(response.data.message);

            getProjects();

        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    // UPDATE STATUS
    const updateStatus = async (project, status) => {
        try {

            const response = await API.patch(
                "/api/projects/update",
                {
                    id: project._id,
                    name: project.name,
                    description: project.description,
                    startDate: project.startDate,
                    dueDate: project.dueDate,
                    status
                },
                config
            );

            if (response.data.success) {
                getProjects();
            }

        } catch (error) {
            alert(error.response?.data?.message || "Status update failed");
        }
    };

    return (

        <div className="min-h-screen bg-purple-100 p-6">

            <div className="mx-auto max-w-6xl">

                {/* HEADER */}

                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        <h1 className="text-3xl font-bold text-purple-900">
                            My Projects
                        </h1>

                        <p className="mt-2 text-purple-600">
                            Organize and manage all your projects in one place.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white px-6 py-4 shadow-sm">
                        <p className="text-sm text-purple-500">
                            Total Projects
                        </p>

                        <h2 className="text-2xl font-bold text-purple-800">
                            {projects.length}
                        </h2>
                    </div>

                </div>

                {/* PROJECT FORM */}

                <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

                    <h2 className="mb-5 text-xl font-bold text-purple-900">
                        {editId ? "Edit Project" : "Create New Project"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            <div>
                                <label className="mb-2 block font-medium text-purple-800">
                                    Project Name
                                </label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter project name"
                                    required
                                    className="w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-800">
                                    Start Date
                                </label>

                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-800">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                    className="w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-purple-800">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Enter project description"
                                    className="w-full rounded-lg border border-purple-200 px-4 py-3 outline-none focus:border-purple-500"
                                />
                            </div>

                        </div>

                        {/* TEAM ALLOCATION */}

                        <div className="mt-6">

                            <label className="mb-3 block font-semibold text-purple-800">
                                Allocate Team Members
                            </label>

                            {teamMembers.length === 0 ? (

                                <p className="rounded-lg bg-purple-50 p-4 text-sm text-purple-600">
                                    No team members available. Please add team members first.
                                </p>

                            ) : (

                                <div className="grid grid-cols-1 gap-3 rounded-xl border border-purple-200 p-4 sm:grid-cols-2">

                                    {teamMembers.map((member) => (

                                        <label
                                            key={member._id}
                                            className="flex cursor-pointer items-center gap-3 rounded-lg bg-purple-50 p-3 hover:bg-purple-100"
                                        >

                                            <input
                                                type="checkbox"
                                                checked={selectedMembers.includes(member._id)}
                                                onChange={() => handleMemberSelect(member._id)}
                                                className="h-4 w-4 accent-purple-600"
                                            />

                                            <div>
                                                <p className="font-semibold text-purple-900">
                                                    {member.name}
                                                </p>

                                                <p className="text-sm text-purple-600">
                                                    {member.role}
                                                </p>
                                            </div>

                                        </label>

                                    ))}

                                </div>

                            )}

                            <p className="mt-2 text-sm text-purple-600">
                                Selected Members: {selectedMembers.length}
                            </p>

                        </div>

                        <div className="mt-6 flex flex-wrap gap-3">

                            <button
                                type="submit"
                                className="rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
                            >
                                {editId ? "Update Project" : "Create Project"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-lg bg-gray-200 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-300"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>

                </div>

                {/* PROJECT LIST */}

                <div>

                    <h2 className="mb-5 text-2xl font-bold text-purple-900">
                        All Projects
                    </h2>

                    {projects.length === 0 ? (

                        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">

                            <div className="mb-3 text-5xl">
                                📁
                            </div>

                            <h3 className="text-xl font-semibold text-purple-900">
                                No Projects Yet
                            </h3>

                            <p className="mt-2 text-purple-500">
                                Create your first project to get started.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                            {projects.map((project) => (

                                <div
                                    key={project._id}
                                    className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="mb-4 flex items-center justify-between">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl">
                                            📁
                                        </div>

                                        <select
                                            value={project.status}
                                            onChange={(e) =>
                                                updateStatus(project, e.target.value)
                                            }
                                            className="rounded-lg border border-purple-200 bg-purple-50 px-3 py-2 text-sm text-purple-800 outline-none"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Completed">Completed</option>
                                        </select>

                                    </div>

                                    <h3 className="mb-2 text-xl font-bold text-purple-900">
                                        {project.name}
                                    </h3>

                                    <p className="mb-4 min-h-12 text-sm text-gray-500">
                                        {project.description || "No description added"}
                                    </p>

                                    <div className="space-y-2 text-sm text-purple-700">

                                        <p>
                                            Start Date: {
                                                project.startDate
                                                    ? new Date(project.startDate).toLocaleDateString("en-IN")
                                                    : "Not set"
                                            }
                                        </p>

                                        <p>
                                            Due Date: {
                                                project.dueDate
                                                    ? new Date(project.dueDate).toLocaleDateString("en-IN")
                                                    : "Not set"
                                            }
                                        </p>

                                    </div>

                                    {/* ALLOCATED TEAM MEMBERS */}

                                    <div className="mt-4 border-t border-purple-100 pt-4">

                                        <h4 className="mb-2 font-semibold text-purple-900">
                                            Team Members
                                        </h4>

                                        {project.teamMembers?.length > 0 ? (

                                            <div className="space-y-2">

                                                {project.teamMembers.map((member) => (

                                                    <div
                                                        key={member._id}
                                                        className="rounded-lg bg-purple-50 p-2"
                                                    >
                                                        <p className="font-medium text-purple-800">
                                                            {member.name}
                                                        </p>

                                                        <p className="text-xs text-purple-600">
                                                            {member.role}
                                                        </p>
                                                    </div>

                                                ))}

                                            </div>

                                        ) : (

                                            <p className="text-sm text-gray-500">
                                                No team members allocated
                                            </p>

                                        )}

                                    </div>

                                    <div className="mt-6 flex gap-3 border-t border-purple-100 pt-4">

                                        <button
                                            onClick={() => editProject(project)}
                                            className="flex-1 rounded-lg bg-purple-100 px-4 py-2 font-medium text-purple-700 hover:bg-purple-200"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => deleteProject(project._id)}
                                            className="flex-1 rounded-lg bg-red-100 px-4 py-2 font-medium text-red-600 hover:bg-red-200"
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

export default Projects;
