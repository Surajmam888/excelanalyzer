// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Users from "./pages/Users";
// import UserDetails from "./pages/UserDetails";
// import Reports from "./pages/Reports";
// import ExcelUpload from "./components/ExcelUpload";
// import Profile from "./pages/Profile";
// import BarChart from "./pages/BarChart";
// import PrivateRoute from "./components/PrivateRoute";
// import HomePage from "./pages/HomePage";
// import Settings from "./pages/Settings";
// import UploadHistory from "./pages/UploadHistory";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />

//         <Route element={<PrivateRoute allowedRoles={["Admin", "User"]} />}>
//           <Route path="/dashboard" element={<Dashboard />}>
//             <Route index element={<BarChart />} />

//             <Route element={<PrivateRoute allowedRoles={["Admin"]} />}>
//               <Route path="users" element={<Users />} />
//               <Route path="users/:id" element={<UserDetails />} />
//               <Route path="reports" element={<Reports />} />
//               <Route path="upload" element={<ExcelUpload />} />
//             </Route>

//             <Route element={<PrivateRoute allowedRoles={["User"]} />}>
//               <Route path="profile" element={<Profile />} />
//               <Route path="settings" element={<Settings />} />
//               <Route path="history" element={<UploadHistory />} />
//             </Route>
//           </Route>
//         </Route>

//         <Route path="/unauthorized" element={<h1>🚫 Access Denied</h1>} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import Reports from "./pages/Reports";
import ExcelUpload from "./components/ExcelUpload";
import BarChart from "./pages/BarChart";
import PrivateRoute from "./components/PrivateRoute";
import HomePage from "./pages/HomePage";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import UploadHistory from "./pages/UploadHistory";

function App() {
  return (
    // <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<PrivateRoute />}>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<BarChart />} />

            <Route path="users" element={<Users />} />
            <Route path="users/:id" element={<UserDetails />} />
            <Route path="reports" element={<Reports />} />
            <Route path="upload" element={<ExcelUpload />} />
            <Route path="upload-history" element={<UploadHistory />} />
             <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="/unauthorized" element={<h1>🚫 Access Denied</h1>} />
      </Routes>
    // </BrowserRouter>
  );
}

export default App;

