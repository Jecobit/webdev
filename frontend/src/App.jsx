import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

// ✅ Import your pages
import ResidentsPage from "./pages/ResidentsPage";
import HouseholdsPage from "./pages/HouseholdsPage";
import IncidentsPage from "./pages/IncidentsPage";
import DocumentsPage from "./pages/DocumentsPage";
import CertificatePage from "./pages/CertificatePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/Register.jsx";



export default function App() {
  const location = useLocation();

  // ✅ Hide the navbar when on the login or register page
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/" ||
    location.pathname === "/register"; // ✅ added this line

  return (
    <>
      {/* ✅ Navbar — visible on all pages except Login and Register */}
      {!hideNavbar && (
        <AppBar position="static" color="primary">
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6">Barangay Information System</Typography>

            <div>
              <Button color="inherit" component={Link} to="/residents">
                Residents
              </Button>
              <Button color="inherit" component={Link} to="/households">
                Households
              </Button>
              <Button color="inherit" component={Link} to="/incidents">
                Incidents
              </Button>
              <Button color="inherit" component={Link} to="/documents">
                Documents
              </Button>
              <Button color="inherit" component={Link} to="/certificate">
                Certificate
              </Button>
            </div>
          </Toolbar>
        </AppBar>
      )}

      {/* ✅ Main content area */}
      <Container sx={{ marginTop: hideNavbar ? 0 : 4 }}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> {/* ✅ Added this */}
          <Route path="/residents" element={<ResidentsPage />} />
          <Route path="/households" element={<HouseholdsPage />} />
          <Route path="/incidents" element={<IncidentsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/certificate" element={<CertificatePage />} />
        </Routes>
      </Container>
    </>
  );
}
