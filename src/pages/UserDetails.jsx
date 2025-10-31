import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/user/${id}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error("Error fetching user:", err));
  }, [id]);

  if (!user) return <p className="p-6 text-gray-500">Loading user details...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 border">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">👤 User Details</h2>

        <p className="mb-2">
          <span className="font-semibold">Name:</span> {user.name}
        </p>
        <p className="mb-2">
          <span className="font-semibold">Email:</span> {user.email}
        </p>
        <p className="mb-2">
          <span className="font-semibold">Role:</span> {user.role}
        </p>
        <p className="mb-4">
          <span className="font-semibold">Status:</span>{" "}
          {user.status === 1 ? "Active ✅" : "Inactive ❌"}
        </p>

        <button
          onClick={() => navigate("/dashboard/users")}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          ⬅ Back to Users
        </button>
      </div>
    </div>
  );
};

export default UserDetails;
