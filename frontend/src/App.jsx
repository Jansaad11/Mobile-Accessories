import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomNavbar from "./Navbar";
import Footer from "./Footer";

// Import your pages
import Home from "./Component/Home";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Signup from "./Component/Signup";
import Cart from "./Component/Cart";

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <CustomNavbar />

        {/* Main Content Area */}
        <main className="flex-grow-1 container-fluid py-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
