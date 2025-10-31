import Navbar from "../components/Navbar";
import { Button, Card, CardContent, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";
import { Upload, BarChart3, Cpu, LayoutDashboard } from "lucide-react";

export default function Homepage() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "grey.100",
      }}
    >
      <Box sx={{ bgcolor: "grey.900", color: "white" }}>
        <Navbar />
      </Box>

      <Box
        component="section"
        sx={{
          flex: 1,
          textAlign: "center",
          px: 4,
          py: 10,
          bgcolor: "linear-gradient(to bottom right, #121212, #1e1e1e)",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-extrabold"
          style={{
            fontSize: "3rem",
            fontWeight: 800,
            color: "#000",
          }}
        >
          Excel Analytics Platform
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{
            marginTop: "1rem",
            fontSize: "1.25rem",
            color: "#b0b0b0",
            maxWidth: "650px",
            marginInline: "auto",
          }}
        >
          Upload Excel files, generate interactive 2D/3D charts, and get AI-powered insights – all in one place.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          style={{ marginTop: "2rem" }}
        >
          <Button
            variant="contained"
            size="large"
            sx={{
              borderRadius: "20px",
              px: 6,
              py: 1.5,
              fontSize: "1.1rem",
              bgcolor: "black",
              "&:hover": { bgcolor: "grey.800" },
            }}
          >
            Get Started
          </Button>
        </motion.div>
      </Box>

      {/* Features Section */}
      <Box component="section" sx={{ px: 4, py: 10, bgcolor: "white" }}>
        <Box sx={{ maxWidth: "1100px", mx: "auto", textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold" mb={4} color="grey.900">
            Powerful Features
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
              gap: 3,
            }}
          >
            {[
              { icon: <Upload className="w-10 h-10 text-black" />, title: "Upload Excel", desc: "Easily upload .xls or .xlsx files pdf." },
              { icon: <BarChart3 className="w-10 h-10 text-black" />, title: "Interactive Charts", desc: "Generate 2D and 3D visualizations." },
              { icon: <Cpu className="w-10 h-10 text-black" />, title: "AI Insights", desc: "Get smart summaries and trends." },
              { icon: <LayoutDashboard className="w-10 h-10 text-black" />, title: "User Dashboard", desc: "Track uploads and analysis history." },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    borderRadius: "20px",
                    p: 2,
                    boxShadow: 4,
                    transition: "all 0.3s",
                    "&:hover": { transform: "translateY(-6px)", boxShadow: 8 },
                  }}
                >
                  <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                    {f.icon}
                    <Typography variant="h6" fontWeight="600">
                      {f.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {f.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Visualization Section */}
      <Box component="section" sx={{ px: 4, py: 12, bgcolor: "grey.50" }}>
        <Box sx={{ maxWidth: "1100px", mx: "auto", display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 6, alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            style={{ flex: 1, textAlign: "left" }}
          >
            <Typography variant="h4" fontWeight="bold" mb={2} color="grey.900">
              Visualize Your Data
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={3}>
              Select columns, choose chart types, and instantly generate downloadable graphs to explore your data better.
            </Typography>
            <Button
              variant="outlined"
              sx={{
                borderRadius: "20px",
                px: 4,
                color: "black",
                borderColor: "black",
                "&:hover": { bgcolor: "grey.100" },
              }}
            >
              Learn More
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            style={{ flex: 1, display: "flex", justifyContent: "center" }}
          >
            <Box
              sx={{
                bgcolor: "white",
                boxShadow: 6,
                borderRadius: "20px",
                p: 4,
                width: 280,
                height: 220,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BarChart3 className="w-32 h-32 text-black" />
            </Box>
          </motion.div>
        </Box>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: "black", color: "grey.400", py: 3, textAlign: "center" }}>
        <Typography variant="body2">© {new Date().getFullYear()} Excel Analytics Platform. All rights reserved.</Typography>
      </Box>
    </Box>
  );
}
