import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "@/pages/Home/Home";
import Vendors from "@/pages/Vendors/Vendors";
import VendorDetails from "@/pages/vendors/VendorDetails";
import Login from "@/pages/Login/Login";
import Register from "@/pages/Register/Register";

function AppRoutes() {
  return (
    <BrowserRouter>
     <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/vendors"
          element={<Vendors />}
        />

        <Route
          path="/vendors/:id"
          element={<VendorDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
      </Routes>


    </BrowserRouter>
  );
}

export default AppRoutes;