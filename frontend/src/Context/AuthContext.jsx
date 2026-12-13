
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import axios from "axios";

const AuthContext = createContext(null);

const API = "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // FETCH LOGGED-IN USER FROM BACKEND
  const getCurrentUser = async () => {
    try {
      const response = await axios.get(
        `${API}/users/profile`,
        { withCredentials: true }
      );

      setUser(response.data.user);
      return response.data.user;

    } catch (error) {
      setUser(null);
      return null;
    }
  };

  // CHECK SESSION ON REFRESH
  useEffect(() => {
  const checkSession = async () => {
    try {
      await getCurrentUser();
    } finally {
      setAuthLoading(false);
    }
  };

  checkSession();
}, []);

  // LOGIN
  const login = async (loginData) => {
    try {
      const response = await axios.post(
        `${API}/auth/login`,
        loginData,
        { withCredentials: true }
      );

      setUser(response.data.user);

      return {
        success: true,
        user: response.data.user,
      };

    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Login failed",
      };
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await axios.post(
        `${API}/auth/logout`,
        {},
        { withCredentials: true }
      );
    } finally {
      setUser(null);
    }
  };

  // UPDATE REACT STATE AFTER PROFILE API SUCCESS
  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        getCurrentUser,
        authLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
