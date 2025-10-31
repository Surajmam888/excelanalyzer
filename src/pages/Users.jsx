// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Eye, Trash2, Power, PowerOff, ChevronLeft, ChevronRight, X } from "lucide-react";
// import Person from "../assets/User/Person.png";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState('');
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [selectedUser, setSelectedUser] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const limit = 5;

//   useEffect(() => {
//     fetchUsers();
//   }, [page, search]);

//   const fetchUsers = () => {
//     axios
//       .get(`http://localhost:3001/user/fetch?search=${search}&page=${page}&limit=${limit}`)
//       .then(res => {
//         setUsers(res.data.users);
//         setTotalPages(res.data.totalPages);
//       })
//       .catch(err => {
//         console.error('Error fetching users:', err);
//       });
//   };

//   const toggleStatus = (userId, currentStatus) => {
//     const updatedStatus = currentStatus === 1 ? 0 : 1;

//     axios
//       .put(`http://localhost:3001/user/status/${userId}`, { status: updatedStatus })
//       .then(() => {
//         setUsers(prev =>
//           prev.map(user =>
//             user._id === userId ? { ...user, status: updatedStatus } : user
//           )
//         );
//       })
//       .catch(err => {
//         console.error('Error updating status:', err);
//       });
//   };

//   const deleteUser = (userId) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       axios
//         .delete(`http://localhost:3001/user/delete/${userId}`)
//         .then(() => {
//           setUsers(prev => prev.filter(user => user._id !== userId));
//         })
//         .catch(err => {
//           console.error('Error deleting user:', err);
//         });
//     }
//   };

//   const viewProfile = (userId) => {
//     axios
//       .get(`http://localhost:3001/user/${userId}`)
//       .then(res => {
//         setSelectedUser(res.data);
//         setShowModal(true);
//       })
//       .catch(err => {
//         console.error("Error fetching user details:", err);
//       });
//   };

//   const handleSearchChange = (e) => {
//     setSearch(e.target.value);
//     setPage(1);
//   };

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">User List</h2>

//       <div className="mb-4 flex gap-2">
//         <input
//           type="text"
//           value={search}
//           onChange={handleSearchChange}
//           placeholder="Search by name"
//           className="border px-3 py-2 rounded w-64"
//         />
//       </div>

//       <table className="table-auto w-full border">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="border px-4 py-2">#</th>
//             <th className="border px-4 py-2">Name</th>
//             <th className="border px-4 py-2">Email</th>
//             <th className="border px-4 py-2">Role</th>
//             <th className="border px-4 py-2">Status</th>
//             <th className="border px-4 py-2">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user, i) => (
//             <tr key={user._id}>
//               <td className="border px-4 py-2">{(page - 1) * limit + i + 1}</td>
//               <td className="border px-4 py-2">{user.name}</td>
//               <td className="border px-4 py-2">{user.email}</td>
//               <td className="border px-4 py-2">{user.role}</td>
//               <td className="border px-4 py-2">
//                 <button
//                   onClick={() => toggleStatus(user._id, user.status)}
//                   className={`flex items-center gap-2 px-3 py-1 rounded text-white ${user.status === 1 ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
//                     }`}
//                 >
//                   {user.status === 1 ? <PowerOff size={16} /> : <Power size={16} />}
//                   {user.status === 1 ? 'Deactivate' : 'Activate'}
//                 </button>
//               </td>
//               <td className="border px-4 py-2 flex gap-2">
//                 <button
//                   onClick={() => viewProfile(user._id)}
//                   className="flex items-center gap-2 px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-800"
//                 >
//                   <Eye size={16} /> View
//                 </button>
//                 <button
//                   onClick={() => deleteUser(user._id)}
//                   className="flex items-center gap-2 px-3 py-1 rounded bg-red-600 text-white hover:bg-red-800"
//                 >
//                   <Trash2 size={16} /> Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div className="mt-4 flex gap-3 items-center">
//         <button
//           disabled={page <= 1}
//           onClick={() => setPage(prev => prev - 1)}
//           className="flex items-center gap-1 px-3 py-1 border rounded disabled:opacity-50"
//         >
//           <ChevronLeft size={16} /> Prev
//         </button>
//         <span>Page {page} of {totalPages}</span>
//         <button
//           disabled={page >= totalPages}
//           onClick={() => setPage(prev => prev + 1)}
//           className="flex items-center gap-1 px-3 py-1 border rounded disabled:opacity-50"
//         >
//           Next <ChevronRight size={16} />
//         </button>
//       </div>

//       {showModal && selectedUser && (
//         <div className="fixed inset-0 flex items-center justify-center bg-transparent">
//           <div className="bg-white w-96 p-6 rounded-2xl shadow-xl relative text-center">
//             <button
//               onClick={() => setShowModal(false)}
//               className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
//             >
//               <X size={22} />
//             </button>

//             <div className="flex justify-center">
//               <img
//                 src={Person}
//                 alt="User"
//                 className="w-24 h-24 rounded-full border-4 border-gray-200 shadow-md"
//               />
//             </div>

//             <h3 className="text-xl font-bold mt-4">{selectedUser.name}</h3>
//             <p className="text-gray-600">{selectedUser.email}</p>

//             <div className="mt-6 space-y-3 text-center">
//               <p><strong>Role:</strong> {selectedUser.role}</p>
//               <p>
//                 <strong>Status:</strong>{" "}
//                 <span
//                   className={`px-3 py-1 rounded-full text-sm ${selectedUser.status === 1
//                     ? "bg-green-100 text-green-700"
//                     : "bg-red-100 text-red-700"
//                     }`}
//                 >
//                   {selectedUser.status === 1 ? "Active" : "Inactive"}
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>
//       )}


//     </div>
//   );
// };

// export default Users;



import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Eye,
  Trash2,
  Power,
  PowerOff,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import Person from "../assets/User/Person.png";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const limit = 5;

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  const fetchUsers = () => {
    axios
      .get(
        `http://localhost:3001/user/fetch?search=${search}&page=${page}&limit=${limit}`
      )
      .then((res) => {
        setUsers(res.data.users);
        setTotalPages(res.data.totalPages);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  };

  const toggleStatus = (userId, currentStatus) => {
    const updatedStatus = currentStatus === 1 ? 0 : 1;

    axios
      .put(`http://localhost:3001/user/status/${userId}`, {
        status: updatedStatus,
      })
      .then(() => {
        setUsers((prev) =>
          prev.map((user) =>
            user._id === userId ? { ...user, status: updatedStatus } : user
          )
        );
      })
      .catch((err) => {
        console.error("Error updating status:", err);
      });
  };

  const deleteUser = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios
        .delete(`http://localhost:3001/user/delete/${userId}`)
        .then(() => {
          setUsers((prev) => prev.filter((user) => user._id !== userId));
        })
        .catch((err) => {
          console.error("Error deleting user:", err);
        });
    }
  };

  const viewProfile = (userId) => {
    axios
      .get(`http://localhost:3001/user/${userId}`)
      .then((res) => {
        setSelectedUser(res.data);
        setShowModal(true);
      })
      .catch((err) => {
        console.error("Error fetching user details:", err);
      });
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-extrabold mb-6 text-gray-800">
        👥 User Management
      </h2>

      {/* Search */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="🔍 Search by name or email..."
          className="border px-4 py-2 rounded-lg w-80 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="w-full text-sm text-left border border-gray-200 rounded-lg">
          <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr
                key={user._id}
                className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition"
              >
                <td className="px-4 py-3 font-semibold text-gray-700">
                  {(page - 1) * limit + i + 1}
                </td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3">{user.role}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleStatus(user._id, user.status)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-white shadow-md transition ${
                      user.status === 1
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {user.status === 1 ? (
                      <PowerOff size={16} />
                    ) : (
                      <Power size={16} />
                    )}
                    {user.status === 1 ? "Deactivate" : "Activate"}
                  </button>
                </td>
                <td className="px-4 py-3 flex gap-3">
                  <button
                    onClick={() => viewProfile(user._id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500 text-white font-medium shadow-md hover:bg-blue-700 transition"
                  >
                    <Eye size={16} /> View
                  </button>
                  <button
                    onClick={() => deleteUser(user._id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium shadow-md hover:from-red-600 hover:to-pink-600 transition"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex gap-4 items-center justify-center">
        <button
          disabled={page <= 1}
          onClick={() => setPage((prev) => prev - 1)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border shadow-md disabled:opacity-50 bg-gray-100 hover:bg-gray-200 transition"
        >
          <ChevronLeft size={16} /> Prev
        </button>
        <span className="font-medium">
          Page {page} of {totalPages}
        </span>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((prev) => prev + 1)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border shadow-md disabled:opacity-50 bg-gray-100 hover:bg-gray-200 transition"
        >
          Next <ChevronRight size={16} />
        </button>
      </div>

      {/* Profile Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-96 p-6 rounded-2xl shadow-2xl relative text-center">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              <X size={22} />
            </button>

            <div className="flex justify-center">
              <img
                src={Person}
                alt="User"
                className="w-24 h-24 rounded-full border-4 border-blue-200 shadow-lg"
              />
            </div>

            <h3 className="text-xl font-bold mt-4 text-gray-800">
              {selectedUser.name}
            </h3>
            <p className="text-gray-600">{selectedUser.email}</p>

            <div className="mt-6 space-y-3 text-center">
              <p>
                <strong>Role:</strong> {selectedUser.role}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedUser.status === 1
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {selectedUser.status === 1 ? "Active" : "Inactive"}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;
