import React from "react";
import Login from "./Pages/Login/Login";
import Registration from "./Pages/Registration/Registration";
import Home from "./Pages/Home/Home";
import Navbar from "./Components/Navbar.jsx/Navbar";
import Footer from "./Components/Footer/Footer";
import Categoryblogs from "./Pages/Categoryblogs/Categoryblogs";
import Dedicated from "./Pages/DedicatedBlog/Dedicated";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />

        {/* Category blogs */}
        <Route path="/blogs/category/:category" element={<Categoryblogs />} />

        {/* Single blog */}
        <Route path="/blogs/:id" element={<Dedicated />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
