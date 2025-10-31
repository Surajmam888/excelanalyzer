import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
} from "@mui/material";

export default function Profile() {
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!userId) return;
    axios
      .get(`http://localhost:3001/user/fetch`) 
      .then((res) => {
        const users = res.data.users || [];
        const found = users.find((u) => String(u._id) === String(userId));
        setProfile(found || null);
      })
      .catch((err) => console.error("Error fetching profile:", err));
  }, [userId]);

  if (!profile) {
    return (
      <Box sx={{ textAlign: "center", mt: 10, color: "gray" }}>
        Loading profile...
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6, px: 2 }}>
      <Card
        sx={{
          maxWidth: 400,
          width: "100%",
          borderRadius: 4,
          boxShadow: 6,
          textAlign: "center",
          p: 3,
        }}
      >
        <CardContent>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
            {profile.name}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {profile.email}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ mb: 2 }}>
            <Typography variant="body1" component="span">
              <strong>Role:</strong>
            </Typography>
            <Chip
              label={profile.role}
              color={profile.role === "admin" ? "primary" : "secondary"}
              size="small"
              sx={{ ml: 1 }}
            />
          </Box>

          <Box>
            <Typography variant="body1" component="span">
              <strong>Status:</strong>
            </Typography>
            <Chip
              label={profile.status === 1 ? "Active" : "Inactive"}
              color={profile.status === 1 ? "success" : "error"}
              size="small"
              sx={{ ml: 1 }}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
