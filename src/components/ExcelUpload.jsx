// import { useState } from 'react';
// import axios from 'axios';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// export default function ExcelUpload() {
//   const [file, setFile] = useState(null);

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleUpload = async () => {
//     if (!file) {
//       toast.warning("Please select a file first!");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("excelFile", file);

//     try {
//       const response = await axios.post("http://localhost:3001/api/upload", formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//       });
//       toast.success(response.data.message || "Upload successful");
//       setFile(null);
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to upload file.");
//       console.error("Upload Error:", error);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-100 bg-gray-50 px-4">
//       <ToastContainer position="top-center" autoClose={2000} theme="colored" />

//       <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md space-y-4">
//         <h2 className="text-2xl font-bold text-center text-blue-600">Upload Excel File</h2>

//         <input
//           type="file"
//           accept=".xlsx, .xls"
//           onChange={handleFileChange}
//           className="w-full border rounded-lg p-2"
//         />

//         {file && (
//           <p className="text-sm text-gray-600">Selected file: {file.name}</p>
//         )}

//         <button
//           onClick={handleUpload}
//           className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition"
//         >
//           Upload
//         </button>
//       </div>
//     </div>
//   );
// }



import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UploadCloud } from "lucide-react";

export default function ExcelUpload() {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.warning("⚠️ Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("excelFile", file);

    try {
      const response = await axios.post("http://localhost:3001/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success(response.data.message || "✅ Upload successful!");
      setFile(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "❌ Failed to upload file.");
      console.error("Upload Error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
      <ToastContainer position="top-center" autoClose={2000} theme="colored" />

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg space-y-6">
        <h2 className="text-3xl font-extrabold text-center text-indigo-600">
          Upload Excel File
        </h2>
        <p className="text-center text-gray-500 text-sm">
          Drag & drop your Excel file here or select from your computer
        </p>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer transition ${
            dragActive
              ? "border-indigo-600 bg-indigo-50"
              : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50"
          }`}
        >
          <UploadCloud className="text-indigo-500 mb-3" size={40} />
          <label
            htmlFor="fileUpload"
            className="text-sm font-medium text-gray-700"
          >
            {file ? (
              <span className="text-green-600 font-semibold">
                {file.name}
              </span>
            ) : (
              "Click to browse or drag file here"
            )}
          </label>
          <input
            id="fileUpload"
            type="file"
            accept=".xlsx, .xls"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <button
          onClick={handleUpload}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:from-indigo-700 hover:to-purple-700 transition duration-300 flex items-center justify-center"
        >
          <UploadCloud size={20} className="mr-2" />
          Upload File
        </button>
      </div>
    </div>
  );
}
