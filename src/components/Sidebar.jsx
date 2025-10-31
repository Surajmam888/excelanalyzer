import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, BarChart3, Upload, History } from "lucide-react";

export default function Sidebar({ isOpen }) {
  const location = useLocation();

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { to: "/dashboard/users", label: "Users", icon: <Users size={20} /> },
    { to: "/dashboard/reports", label: "Reports", icon: <BarChart3 size={20} /> },
    { to: "/dashboard/upload", label: "Excel Upload", icon: <Upload size={20} /> },
    { to: "/dashboard/upload-history", label: "Upload History", icon: <History size={20} /> }, // ✅ new link
  ];

  return (
    <aside
      className={`bg-gray-900 text-gray-300 w-64 h-full p-5 shadow-lg
        absolute z-20 top-[64px] md:static md:block
        transition-all duration-300
        ${isOpen ? "left-0" : "-left-64"}
      `}
    >
      <nav>
        <ul className="space-y-3">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200
                    ${
                      isActive
                        ? "bg-indigo-600 text-white font-semibold shadow-md"
                        : "hover:bg-gray-800 hover:text-white"
                    }
                  `}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}






// import { Link } from "react-router-dom";

// export default function Sidebar({ isOpen, role }) {
//   return (
//     <aside
//       className={`
//         bg-gray-100 p-4 w-64 h-full
//         absolute z-20 top-[64px] md:static md:block
//         ${isOpen ? "block" : "hidden"}
//       `}
//     >
//       <nav>
//         <ul className="space-y-4">
//           {role === "admin" ? (
//             <>
//               <li>
//                 <Link to="/dashboard" className="block hover:text-blue-600">
//                   Dashboard
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/dashboard/users" className="block hover:text-blue-600">
//                   Users
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/dashboard/reports" className="block hover:text-blue-600">
//                   Reports
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   to="/dashboard/upload"
//                   className="block hover:text-blue-600 font-semibold text-green-700"
//                 >
//                   Excel Upload
//                 </Link>
//               </li>
//             </>
//           ) : (
//             <>
//               <li>
//                 <Link to="/dashboard/profile" className="block hover:text-blue-600">
//                   Profile
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/dashboard/settings" className="block hover:text-blue-600">
//                   Settings
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/dashboard/history" className="block hover:text-blue-600">
//                   Upload History
//                 </Link>
//               </li>
//             </>
//           )}
//         </ul>
//       </nav>
//     </aside>
//   );
// }

