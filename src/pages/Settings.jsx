import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Avatar,
  Divider,
} from "@mui/material";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Upload as UploadIcon } from "@mui/icons-material";

export default function Settings() {
  const [settings, setSettings] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
  });

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSettings({ ...settings, image: URL.createObjectURL(file) });
    }
  };

  const handleSave = () => {
    console.log("Settings saved:", settings);
    alert("✅ Settings updated successfully!");
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6, px: 2 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ width: "100%", maxWidth: 600 }}
      >
        <Paper
          sx={{
            p: 4,
            borderRadius: 4,
            boxShadow: 6,
            background: "linear-gradient(to bottom right, #1e1b4b, #1e3a8a, #0f172a)",
            color: "white",
          }}
        >
          {/* Header Section */}
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            <Avatar sx={{ bgcolor: "black", width: 48, height: 48 }}>
              <SettingsIcon />
            </Avatar>
            <Typography variant="h5" fontWeight="bold" color="white">
              User Settings
            </Typography>
          </Box>

          <Divider sx={{ mb: 3, borderColor: "rgba(255,255,255,0.2)" }} />

          {/* Image Upload */}
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            <Avatar
              src={settings.image}
              alt="Profile"
              sx={{ width: 70, height: 70, border: "2px solid white" }}
            />
            <Button
              variant="outlined"
              component="label"
              startIcon={<UploadIcon />}
              sx={{
                color: "white",
                borderColor: "white",
                "&:hover": { borderColor: "#6366f1", color: "#6366f1" },
              }}
            >
              Upload Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageChange}
              />
            </Button>
          </Box>

          {/* Input Fields */}
          <TextField
            label="Full Name"
            name="name"
            fullWidth
            margin="normal"
            variant="outlined"
            value={settings.name}
            onChange={handleChange}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />
          <TextField
            label="Email Address"
            name="email"
            fullWidth
            margin="normal"
            variant="outlined"
            value={settings.email}
            onChange={handleChange}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            margin="normal"
            variant="outlined"
            value={settings.password}
            onChange={handleChange}
            InputLabelProps={{ style: { color: "white" } }}
            InputProps={{ style: { color: "white" } }}
          />

          {/* Save Button */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{
              mt: 3,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: "bold",
              background: "black",
              border: "1px solid white",
              "&:hover": {
                background: "#222",
              },
            }}
            onClick={handleSave}
          >
            💾 Save Changes
          </Button>
        </Paper>
      </motion.div>
    </Box>
  );
}
