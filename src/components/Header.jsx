import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ onMenuClick }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/"); 
  };

  return (
    <header className="flex items-center justify-between bg-gray-900 text-gray-200 shadow-md px-4 py-3 w-full">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="md:hidden text-2xl text-gray-300 hover:text-white transition"
        >
          ☰
        </button>

        <div className="text-xl font-bold text-white tracking-wide">
          Dashboard
        </div>
      </div>

      <div className="relative">
        <button
          className="flex items-center gap-2 hover:text-white transition"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <img
            src="https://i.pravatar.cc/40"
            alt="user"
            className="w-9 h-9 rounded-full border border-gray-600"
          />
          <span className="hidden sm:inline font-medium">Suraj</span>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-10 overflow-hidden">
            <button
              onClick={() => navigate("/dashboard/profile")}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            >
              Profile
            </button>
            <button
              onClick={() => navigate("/dashboard/settings")}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            >
              Settings
            </button>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-2 text-red-400 hover:bg-gray-800 hover:text-red-300 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}








// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Header({ onMenuClick }) {
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const navigate = useNavigate();
//   const { user, logout } = useContext(AuthContext); 

//   const handleLogout = () => {
//     logout();
//     navigate("/login"); 
//   };

//   const handleNavigate = (path) => {
//     navigate(path);
//     setDropdownOpen(false); 
//   };

//   return (
//     <header className="flex items-center justify-between bg-white shadow-md border-b border-gray-200 px-4 py-3 w-full">
//       <div className="flex items-center gap-4">
//         <button
//           onClick={onMenuClick}
//           className="md:hidden text-2xl focus:outline-none"
//         >
//           ☰
//         </button>

//         <div className="text-xl font-bold">Dashboard</div>
//       </div>

//       <div className="relative">
//         <button
//           className="flex items-center gap-2 focus:outline-none"
//           onClick={() => setDropdownOpen(!dropdownOpen)}
//         >
//           <img
//             src="https://i.pravatar.cc/40"
//             alt="user"
//             className="w-9 h-9 rounded-full border"
//           />
//           <span className="hidden sm:inline font-medium">
//             {user?.name || "Guest"}
//           </span>
//         </button>

//         {dropdownOpen && (
//           <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow z-10">
//             <button
//               onClick={() => handleNavigate("/dashboard/profile")}
//               className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//             >
//               Profile
//             </button>
//             <button
//               onClick={() => handleNavigate("/dashboard/settings")}
//               className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//             >
//               Settings
//             </button>
//             <button
//               onClick={handleLogout}
//               className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }
