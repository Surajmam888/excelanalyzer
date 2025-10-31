// import { Navigate, Outlet } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function PrivateRoute() {
//   const { user } = useContext(AuthContext); 

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />; 
// }


import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
