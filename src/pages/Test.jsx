import React, { useEffect, useState } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const Reports = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const recordsPerPage = 10; 

  const fetchRecords = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/records");
      setRecords(response.data);
    } catch (error) {
      console.error("Error fetching records:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/api/records/${id}`);
      setRecords(records.filter((r) => r._id !== id));
    } catch (error) {
      console.error("Error deleting record:", error);
    }
  };

  const handleDownloadRowAsImage = async (record) => {
    const tempDiv = document.createElement("div");
    tempDiv.style.position = "fixed";
    tempDiv.style.left = "-9999px";
    tempDiv.style.background = "#fff";
    tempDiv.style.padding = "10px";
    tempDiv.style.border = "1px solid #ccc";

    tempDiv.innerHTML = Object.entries(record)
      .map(([key, value]) => `<p><b>${key}:</b> ${value}</p>`)
      .join("");

    document.body.appendChild(tempDiv);

    // Add chart
    const canvasChart = document.createElement("canvas");
    tempDiv.appendChild(canvasChart);

    const chart = new ChartJS(canvasChart, {
      type: "bar",
      data: {
        labels: Object.keys(record),
        datasets: [
          {
            label: "Values",
            data: Object.values(record).map((val) =>
              isNaN(val) ? 0 : Number(val)
            ),
            backgroundColor: "rgba(75, 192, 192, 0.6)",
          },
        ],
      },
    });

    await new Promise((resolve) => setTimeout(resolve, 500));

    const canvas = await html2canvas(tempDiv);
    const link = document.createElement("a");
    link.download = `${record.name || "record"}.png`;
    link.href = canvas.toDataURL();
    link.click();

    chart.destroy();
    document.body.removeChild(tempDiv);
  };

  // 🔹 Download record as PDF
  const handleDownloadRowAsPDF = (record) => {
    const doc = new jsPDF();
    const tableData = Object.entries(record).map(([key, value]) => [key, value]);

    doc.text("Student Record", 14, 15);

    autoTable(doc, {
      head: [["Field", "Value"]],
      body: tableData,
      startY: 20,
    });

    doc.save(`${record.name || "record"}.pdf`);
  };

  // 🔹 Search filter
  const filteredRecords = records.filter((rec) =>
    Object.values(rec).some((val) =>
      val?.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  // 🔹 Pagination logic
  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
  const startIndex = (page - 1) * recordsPerPage;
  const paginatedRecords = filteredRecords.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Uploaded Excel Data</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        className="border px-3 py-2 mb-4 w-1/3"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); // reset page when searching
        }}
      />

      {/* Table */}
      <table className="table-auto border-collapse border border-gray-400 w-full">
        <thead>
          <tr>
            {records.length > 0 &&
              Object.keys(records[0]).map((key) => (
                <th
                  key={key}
                  className="border border-gray-400 px-4 py-2 text-left"
                >
                  {key}
                </th>
              ))}
            <th className="border border-gray-400 px-4 py-2">Actions</th>
            <th className="border border-gray-400 px-4 py-2">Download</th>
          </tr>
        </thead>
        <tbody>
          {paginatedRecords.map((record, index) => (
            <tr key={index}>
              {Object.values(record).map((value, i) => (
                <td key={i} className="border border-gray-400 px-4 py-2">
                  {value?.toString()}
                </td>
              ))}
              <td className="border border-gray-400 px-4 py-2">
                <button
                  onClick={() => handleDelete(record._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 mr-2"
                >
                  Delete
                </button>
              </td>
              <td className="border border-gray-400 px-4 py-2">
                <button
                  onClick={() => handleDownloadRowAsImage(record)}
                  className="bg-indigo-500 text-white px-2 py-1 rounded-md hover:bg-indigo-600 mr-2"
                >
                  Img
                </button>
                <button
                  onClick={() => handleDownloadRowAsPDF(record)}
                  className="bg-orange-500 text-white px-2 py-1 rounded-md hover:bg-orange-600"
                >
                  PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex justify-center items-center mt-4 space-x-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 border rounded ${
              page === i + 1 ? "bg-blue-500 text-white" : ""
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Reports;








// import { useState } from "react";

// export default function Header({ onMenuClick }) {
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   return (
//     <header className="flex items-center justify-between bg-white shadow-md border-b border-gray-200 px-4 py-3 w-full">
//       <div className="flex items-center gap-4">
//         <button onClick={onMenuClick} className="md:hidden text-xl">
//           ☰
//         </button>

//         <div className="text-xl font-bold">Dashboard</div>
//       </div>

//       <div className="relative">
//         <button
//           className="flex items-center gap-2"
//           onClick={() => setDropdownOpen(!dropdownOpen)}
//         >
//           <img
//             src="https://i.pravatar.cc/30"
//             alt="user"
//             className="w-8 h-8 rounded-full"
//           />
//           <span className="hidden sm:inline font-medium">Suraj</span>
//         </button>

//         {dropdownOpen && (
//           <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow z-10">
//             <a href="#" className="block px-4 py-2 hover:bg-gray-100">Profile</a>
//             <a href="#" className="block px-4 py-2 hover:bg-gray-100">Settings</a>
//             <button
//               onClick={() => {
//                 localStorage.removeItem('token');
//                 window.location.href = '/';
//               }}
//               className="w-full text-left px-4 py-2 hover:bg-gray-100"
//             >
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }
