
import { useEffect, useState } from "react";
import API from "../components/formSchema/api";

function Team() {

    const [members, setMembers] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [phone, setPhone] = useState("");

    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // GET TEAM MEMBERS
    const getMembers = async () => {
        try {
            const response = await API.get("/api/team/get", config);

            if (response.data.success) {
                setMembers(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        getMembers();
    }, []);

    // ADD / UPDATE TEAM MEMBER
    const handleSubmit = async (e) => {
        e.preventDefault();

        const memberData = {
            name,
            email,
            role,
            phone
        };

        try {

            if (editId) {

                const response = await API.patch(
                    "/api/team/update",
                    {
                        id: editId,
                        ...memberData
                    },
                    config
                );

                alert(response.data.message);

            } else {

                const response = await API.post(
                    "/api/team/add",
                    memberData,
                    config
                );

                alert(response.data.message);
            }

            setName("");
            setEmail("");
            setRole("");
            setPhone("");
            setEditId(null);

            getMembers();

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // EDIT TEAM MEMBER
    const handleEdit = (member) => {
        setEditId(member._id);
        setName(member.name);
        setEmail(member.email);
        setRole(member.role);
        setPhone(member.phone || "");
    };

    // DELETE TEAM MEMBER
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this member?"
        );

        if (!confirmDelete) return;

        try {
            const response = await API.delete(
                "/api/team/delete",
                {
                    ...config,
                    data: { id }
                }
            );

            alert(response.data.message);

            getMembers();

        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    return (
        <div className="min-h-screen bg-purple-50 p-8">

            <h1 className="text-3xl font-bold text-purple-900 mb-2">
                Team Management
            </h1>

            <p className="text-gray-600 mb-8">
                Add and manage your team members.
            </p>

            {/* ADD / UPDATE FORM */}
            <div className="bg-white shadow-md rounded-xl p-6 mb-8">

                <h2 className="text-xl font-bold text-purple-800 mb-5">
                    {editId ? "Update Team Member" : "Add Team Member"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <input
                            type="text"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="border p-3 rounded-lg w-full"
                        />

                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="border p-3 rounded-lg w-full"
                        />

                        <input
                            type="text"
                            placeholder="Enter Role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
                            className="border p-3 rounded-lg w-full"
                        />

                        <input
                            type="tel"
                            placeholder="Enter Phone Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="border p-3 rounded-lg w-full"
                        />

                    </div>

                    <div className="flex gap-3 mt-5">

                        <button
                            type="submit"
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
                        >
                            {editId ? "Update Member" : "Add Member"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    setName("");
                                    setEmail("");
                                    setRole("");
                                    setPhone("");
                                }}
                                className="bg-gray-500 text-white px-6 py-3 rounded-lg"
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>

            </div>

            {/* TEAM MEMBERS LIST */}
            <div className="bg-white shadow-md rounded-xl p-6">

                <h2 className="text-xl font-bold text-purple-800 mb-5">
                    Team Members ({members.length})
                </h2>

                {members.length === 0 ? (

                    <p className="text-gray-500">
                        No team members found. Add your first member!
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>
                                <tr className="bg-purple-100">
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">Role</th>
                                    <th className="p-3">Phone</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {members.map((member) => (

                                    <tr
                                        key={member._id}
                                        className="border-b"
                                    >

                                        <td className="p-3">
                                            {member.name}
                                        </td>

                                        <td className="p-3">
                                            {member.email}
                                        </td>

                                        <td className="p-3">
                                            {member.role}
                                        </td>

                                        <td className="p-3">
                                            {member.phone || "-"}
                                        </td>

                                        <td className="p-3">

                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() => handleEdit(member)}
                                                    className="bg-blue-500 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(member._id)}
                                                    className="bg-red-500 text-white px-3 py-2 rounded-lg"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Team;
