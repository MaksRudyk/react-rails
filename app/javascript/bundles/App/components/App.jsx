import React from "react";
import PropTypes from "prop-types";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { Dashboard } from "./pages/Dashboard";
import { Team } from "./pages/Team";
import { Projects } from "./pages/Projects";
import { Calendar } from "./pages/Calendar";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";

const App = ({ isSignedIn }) => {
  return (
    <Router>
      <Navbar isSignedIn={isSignedIn} />
      <div className="pt-16">
        {" "}
        {/* Add padding-top to account for fixed navbar */}
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/team" element={<Team />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/calendar" element={<Calendar />} />
        </Routes>
      </div>
    </Router>
  );
};

App.propTypes = {
  isSignedIn: PropTypes.bool.isRequired,
};

export default App;
