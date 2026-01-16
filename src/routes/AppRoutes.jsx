import React from "react";
import { Routes, Route } from "react-router-dom";
// import UserDashboard from "../pages/UserDashboard";
// import VendorDashboard from "../pages/VendorDashboard";
import AdminDashboard from "../pages/AdminDashboard";
// import Home from "../pages/Home";

const AppRoutes = () => {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/" element={<AdminDashboard />} />
    </Routes>
  );
};

export default AppRoutes;
