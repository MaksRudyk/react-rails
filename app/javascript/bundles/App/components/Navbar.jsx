import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Dropdown from "./ui/dropdown";
import { UserIcon, Cog8ToothIcon, ArrowLeftEndOnRectangleIcon } from "@heroicons/react/24/outline";

export const Navbar = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isSignedIn, logout, loading } = useAuth();

  const handleLogout = async () => {
    const result = await logout();

    if (result.success) {
      navigate("/login");
    }
  };

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleOutsideClick = (event) => {
    if (!event.target.closest(".navbar-container")) {
      setIsMobileMenuOpen(false);
    }
  };

  const userDropdownItems = isSignedIn
    ? [
        { label: "Profile", onClick: () => navigate("/profile"), icon: <UserIcon /> },
        { label: "Settings", onClick: () => navigate("/settings"), icon: <Cog8ToothIcon /> },
        {
          label: loading ? "Logging out..." : "Logout",
          onClick: handleLogout, icon: <ArrowLeftEndOnRectangleIcon />
        },
      ]
    : [
        { label: "Login", onClick: () => navigate("/login") },
        { label: "Signup", onClick: () => navigate("/signup") },
      ];

  return (
    <>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-10" onClick={handleOutsideClick} />
      )}
      <nav className="navbar-container" id="navbar">
        <div className="navbar-inner">
          <div className="navbar-content">
            <div className="mobile-menu-container">
              <button
                type="button"
                className="mobile-menu-button"
                aria-controls="mobile-menu"
                aria-expanded="false"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <MobileMenuIcon />
              </button>
            </div>
            <div className="navbar-main">
              <div className="navbar-logo">
                <Link to="/">
                  <img
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                    alt="Your Company"
                  />
                </Link>
              </div>
              <div className="navbar-nav">
                <div className="navbar-nav-links">
                  <NavLink to="/dashboard">Dashboard</NavLink>
                  <NavLink to="/podcasts">Podcasts</NavLink>
                  <NavLink to="/projects">Projects</NavLink>
                  <NavLink to="/calendar">Calendar</NavLink>
                </div>
              </div>
            </div>
            <div className="user-menu-container">
              {isSignedIn ? (
                <Dropdown
                  className="p-0 rounded-full"
                  items={userDropdownItems}
                  onItemClick={(item) => item.onClick && item.onClick()}>
                  <img
                    className="user-avatar"
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt=""
                  />
                </Dropdown>
              ) : (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/signup" className="border-1 ml-3">
                    Signup
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {(isMobileMenuOpen) && (
          <div
            className={`mobile-menu ${
              isMobileMenuOpen ? "open" : "closed"
            }`}
            id="mobile-menu">
            <div className="mobile-menu-content">
              <NavLink to="/dashboard" onClick={handleNavLinkClick}>
                Dashboard
              </NavLink>
              <NavLink to="/team" onClick={handleNavLinkClick}>
                Team
              </NavLink>
              <NavLink to="/projects" onClick={handleNavLinkClick}>
                Projects
              </NavLink>
              <NavLink to="/calendar" onClick={handleNavLinkClick}>
                Calendar
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

function MobileMenuIcon() {
  return (
    <>
      <svg
        className="mobile-menu-icon"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        aria-hidden="true"
        data-slot="icon">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
        />
      </svg>
      <svg
        className="mobile-menu-icon-hidden"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        aria-hidden="true"
        data-slot="icon">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 18 18 6M6 6l12 12"
        />
      </svg>
    </>
  );
}
