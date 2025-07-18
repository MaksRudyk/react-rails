import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children, initialSignedIn = false }) => {
  const [isSignedIn, setIsSignedIn] = useState(initialSignedIn);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkAuthStatus = async () => {
    try {
      setLoading(true);

      const axios = require("axios");
      const response = await axios.get("/api/auth/status", {
        withCredentials: true,
      });

      setIsSignedIn(response.data.authenticated);
      setUser(response.data.user);
    } catch (error) {
      console.error("Auth check failed:", error);

      setIsSignedIn(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);

      const axios = require("axios");
      const response = await axios.post(
        "/api/login",
        {
          user: { email, password },
        },
        {
          withCredentials: true,
        }
      );

      console.log("Login response:", response);

      setIsSignedIn(true);
      setUser(response.data.status.data.user);

      return { success: true };
    } catch (error) {
      console.error("Login failed:", error);

      const errorMessage =
        error.response?.data?.status?.message || "Login failed";

      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);

      const axios = require("axios");

      await axios.delete("/api/logout", {
        withCredentials: true,
      });

      setIsSignedIn(false);
      setUser(null);

      return { success: true };
    } catch (error) {
      console.error("Logout failed:", error);

      setIsSignedIn(false);
      setUser(null);

      return { success: false, error: "Logout failed" };
    } finally {
      setLoading(false);
    }
  };

  // Signup function
  const signup = async (name, email, password) => {
    try {
      setLoading(true);
      const axios = require("axios");

      const response = await axios.post(
        "/api/signup",
        {
          user: { name, email, password },
        },
        {
          withCredentials: true,
        }
      );

      setIsSignedIn(true);
      setUser(response.data.data.user);

      return { success: true };
    } catch (error) {
      console.error("Signup failed:", error);

      const errorMessage =
        error.response?.data?.status?.message || "Signup failed";

      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Check auth status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const value = {
    isSignedIn,
    user,
    loading,
    login,
    logout,
    signup,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
