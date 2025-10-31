// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";
// import {
//   Chart,
//   Title,
//   Tooltip,
//   Legend,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   BarController,
// } from "chart.js";

// import { Image as ImageIcon, FileDown, Trash2 } from "lucide-react";

// Chart.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, BarController);

// const Reports = () => {
//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const recordsPerPage = 10;

//   const fetchRecords = async () => {
//     try {
//       const response = await axios.get("http://localhost:3001/api/records");
//       setRecords(response.data);
//     } catch (error) {
//       console.error("Error fetching records:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchRecords();
//   }, []);

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:3001/api/records/${id}`);
//       setRecords(records.filter((r) => r._id !== id));
//     } catch (error) {
//       console.error("Error deleting record:", error);
//     }
//   };

//   const handleDownloadRowAsImage = async (record) => {
//     const tempDiv = document.createElement("div");
//     tempDiv.style.position = "fixed";
//     tempDiv.style.left = "-9999px";
//     tempDiv.style.background = "#fff";
//     tempDiv.style.padding = "10px";
//     tempDiv.style.border = "1px solid #ccc";

//     tempDiv.innerHTML = Object.entries(record)
//       .map(([key, value]) => `<p><b>${key}:</b> ${value}</p>`)
//       .join("");

//     document.body.appendChild(tempDiv);

//     const canvasChart = document.createElement("canvas");
//     tempDiv.appendChild(canvasChart);

//     const chart = new Chart(canvasChart, {
//       type: "bar",
//       data: {
//         labels: Object.keys(record),
//         datasets: [
//           {
//             label: "Values",
//             data: Object.values(record).map((val) =>
//               isNaN(val) ? 0 : Number(val)
//             ),
//             backgroundColor: "rgba(75, 192, 192, 0.6)",
//           },
//         ],
//       },
//     });

//     await new Promise((resolve) => setTimeout(resolve, 500));

//     const canvas = await html2canvas(tempDiv);
//     const link = document.createElement("a");
//     link.download = `${record.name || "record"}.png`;
//     link.href = canvas.toDataURL("image/png");
//     link.click();

//     chart.destroy();
//     document.body.removeChild(tempDiv);
//   };

//   const handleDownloadRowAsPDF = (record) => {
//     const doc = new jsPDF();
//     const tableData = Object.entries(record).map(([key, value]) => [key, value]);

//     doc.text("Student Record", 14, 15);

//     autoTable(doc, {
//       head: [["Field", "Value"]],
//       body: tableData,
//       startY: 20,
//       theme: "grid",
//     });

//     doc.save(`${record.name || "record"}.pdf`);
//   };

//   const filteredRecords = records.filter((rec) =>
//     Object.values(rec).some((val) =>
//       val?.toString().toLowerCase().includes(search.toLowerCase())
//     )
//   );

//   const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
//   const startIndex = (page - 1) * recordsPerPage;
//   const paginatedRecords = filteredRecords.slice(
//     startIndex,
//     startIndex + recordsPerPage
//   );

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">Uploaded Excel Data</h2>

//       <input
//         type="text"
//         placeholder="Search..."
//         className="border px-3 py-2 mb-4 w-1/3"
//         value={search}
//         onChange={(e) => {
//           setSearch(e.target.value);
//           setPage(1);
//         }}
//       />

//       <table className="table-auto border-collapse border border-gray-400 w-full">
//         <thead>
//           <tr>
//             {records.length > 0 &&
//               Object.keys(records[0]).map((key) => (
//                 <th
//                   key={key}
//                   className="border border-gray-400 px-4 py-2 text-left"
//                 >
//                   {key}
//                 </th>
//               ))}
//             <th className="border border-gray-400 px-4 py-2">Actions</th>
//             <th className="border border-gray-400 px-4 py-2">Download</th>
//           </tr>
//         </thead>
//         <tbody>
//           {paginatedRecords.map((record, index) => (
//             <tr key={index}>
//               {Object.values(record).map((value, i) => (
//                 <td key={i} className="border border-gray-400 px-4 py-2">
//                   {value?.toString()}
//                 </td>
//               ))}
//               <td className="border border-gray-400 px-4 py-2 text-center">
//                 <button
//                   onClick={() => handleDelete(record._id)}
//                   className="flex items-center justify-center bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
//                 >
//                   <Trash2 size={16} className="mr-1" />
//                   Delete
//                 </button>
//               </td>
//               <td className="border border-gray-400 px-4 py-2 text-center space-x-2">
//                 <button
//                   onClick={() => handleDownloadRowAsImage(record)}
//                   className="inline-flex items-center bg-indigo-500 text-white p-2 rounded-md hover:bg-indigo-600"
//                 >
//                   <ImageIcon size={18} />
//                 </button>
//                 <button
//                   onClick={() => handleDownloadRowAsPDF(record)}
//                   className="inline-flex items-center bg-orange-500 text-white p-2 rounded-md hover:bg-orange-600"
//                 >
//                   <FileDown size={18} />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <div className="flex justify-center items-center mt-4 space-x-2">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className="px-3 py-1 border rounded disabled:opacity-50"
//         >
//           Prev
//         </button>
//         {[...Array(totalPages)].map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setPage(i + 1)}
//             className={`px-3 py-1 border rounded ${page === i + 1 ? "bg-blue-500 text-white" : ""
//               }`}
//           >
//             {i + 1}
//           </button>
//         ))}
//         <button
//           disabled={page === totalPages}
//           onClick={() => setPage(page + 1)}
//           className="px-3 py-1 border rounded disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Reports;



import React, { useEffect, useState } from "react";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Chart,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  BarController,
} from "chart.js";

import { Image as ImageIcon, FileDown, Trash2 } from "lucide-react";

Chart.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, BarController);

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

    const canvasChart = document.createElement("canvas");
    tempDiv.appendChild(canvasChart);

    const chart = new Chart(canvasChart, {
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
    link.href = canvas.toDataURL("image/png");
    link.click();

    chart.destroy();
    document.body.removeChild(tempDiv);
  };

  const handleDownloadRowAsPDF = (record) => {
    const doc = new jsPDF();
    const tableData = Object.entries(record).map(([key, value]) => [key, value]);

    doc.text("Student Record", 14, 15);

    autoTable(doc, {
      head: [["Field", "Value"]],
      body: tableData,
      startY: 20,
      theme: "grid",
    });

    doc.save(`${record.name || "record"}.pdf`);
  };

  const filteredRecords = records.filter((rec) =>
    Object.values(rec).some((val) =>
      val?.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
  const startIndex = (page - 1) * recordsPerPage;
  const paginatedRecords = filteredRecords.slice(
    startIndex,
    startIndex + recordsPerPage
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">📊 Uploaded Excel Data</h2>

      {/* Search Box */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="border px-4 py-2 rounded-lg w-1/3 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full text-sm text-left text-gray-700 bg-white">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <tr>
              {records.length > 0 &&
                Object.keys(records[0]).map((key) => (
                  <th
                    key={key}
                    className="px-6 py-3 font-semibold tracking-wide uppercase"
                  >
                    {key}
                  </th>
                ))}
              <th className="px-6 py-3 font-semibold tracking-wide uppercase">Actions</th>
              <th className="px-6 py-3 font-semibold tracking-wide uppercase">Download</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRecords.map((record, index) => (
              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition duration-200"
              >
                {Object.values(record).map((value, i) => (
                  <td key={i} className="px-6 py-3">
                    {value?.toString()}
                  </td>
                ))}
                <td className="px-6 py-3 text-center">
                  <button
                    onClick={() => handleDelete(record._id)}
                    className="flex items-center justify-center bg-red-500 text-white px-3 py-1.5 rounded-md hover:bg-red-600 transition duration-200 shadow-sm"
                  >
                    <Trash2 size={16} className="mr-1" />
                    Delete
                  </button>
                </td>
                <td className="px-6 py-3 text-center space-x-2">
                  <button
                    onClick={() => handleDownloadRowAsImage(record)}
                    className="inline-flex items-center bg-indigo-500 text-white p-2 rounded-md hover:bg-indigo-600 transition duration-200 shadow-sm"
                  >
                    <ImageIcon size={18} />
                  </button>
                  <button
                    onClick={() => handleDownloadRowAsPDF(record)}
                    className="inline-flex items-center bg-orange-500 text-white p-2 rounded-md hover:bg-orange-600 transition duration-200 shadow-sm"
                  >
                    <FileDown size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-6 space-x-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-4 py-2 rounded-md shadow-sm transition duration-200 ${
              page === i + 1
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Reports;
