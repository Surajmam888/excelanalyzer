// import { useEffect, useState } from "react";
// import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
// import axios from "axios";

// export default function UploadHistory() {
//   const [history, setHistory] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3001/user/upload-history")
//       .then((res) => {
//         setHistory(res.data.history || []);
//       })
//       .catch((err) => {
//         console.error("Error fetching history:", err);
//       });
//   }, []);

//   return (
//     <Box sx={{ mt: 6, px: 2 }}>
//       <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
//         <Typography variant="h6" gutterBottom>
//           Upload History
//         </Typography>

//         {history.length === 0 ? (
//           <Typography color="text.secondary">No uploads found.</Typography>
//         ) : (
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>#</TableCell>
//                 <TableCell>File Name</TableCell>
//                 <TableCell>Date</TableCell>
//                 <TableCell>Status</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {history.map((item, index) => (
//                 <TableRow key={index}>
//                   <TableCell>{index + 1}</TableCell>
//                   <TableCell>{item.fileName}</TableCell>
//                   <TableCell>{new Date(item.date).toLocaleString()}</TableCell>
//                   <TableCell>{item.status}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         )}
//       </Paper>
//     </Box>
//   );
// }



import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
} from "@mui/material";
import axios from "axios";

export default function UploadHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/records/history")
      .then((res) => {
        setHistory(res.data || []);
      })
      .catch((err) => {
        console.error("Error fetching history:", err);
      });
  }, []);

  const formatSize = (bytes) => {
    if (!bytes) return "0 KB";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <Box sx={{ mt: 6, px: 2 }}>
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: 4,
        }}
      >
        <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
          Upload History
        </Typography>

        {history.length === 0 ? (
          <Typography
            color="text.secondary"
            align="center"
            sx={{ mt: 3, fontStyle: "italic" }}
          >
            No uploads found.
          </Typography>
        ) : (
          <TableContainer sx={{ maxHeight: 400 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f3f4f6" }}>
                  <TableCell>#</TableCell>
                  <TableCell>File Name</TableCell>
                  <TableCell>File Size</TableCell>
                  <TableCell>Uploaded At</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {history.map((item, index) => (
                  <TableRow
                    key={item._id}
                    hover
                    sx={{
                      "&:hover": { backgroundColor: "#f9fafb" },
                    }}
                  >
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item.fileName}</TableCell>
                    <TableCell>{formatSize(item.fileSize)}</TableCell>
                    <TableCell>
                      {new Date(item.uploadedAt).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
}

