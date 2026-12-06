import { createContext, useState, useEffect, useContext } from "react";
export const AppContext = createContext();
const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL; // your backend URL
  // ✅ Login Function
  const loginUser = async (email, password) => {
  setLoading(true);
  try {
    const response = await fetch(`${backendUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (response.ok) {
      setUser(data.user);
      setIsAuthenticated(true);
      localStorage.setItem("user", JSON.stringify(data.user));
      return { success: true, message: "Login successful" };
    } else {
      return { success: false, message: data.message || "Invalid credentials" };
    }
  } catch (error) {
    console.error("❌ Login error:", error);
    return { success: false, message: "Server error" };
  } finally {
    setLoading(false);
  }
};
  // ✅ Signup Function
  const signupUser = async (name, email, password) => {
    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        alert("Signup successful! You can now log in.");
      } else {
        alert(data.message || "Signup failed.");
      }
    } catch (error) {
      console.error("❌ Signup error:", error);
      alert("Something went wrong while signing up.");
    } finally {
      setLoading(false);
    }
  };
  // ✅ Logout Function
  const logoutUser = async () => {
    try {
      await fetch(`${backendUrl}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem("user");
    } catch (error) {
      console.error("❌ Logout error:", error);
    }
  };
// ✅ Send Verification OTP
const sendVerificationOTP = async () => {
  try {
    const response = await fetch(`${backendUrl}/api/auth/sendverifyotp`, {
      method: "POST",
      credentials: "include",
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error sending verification OTP:", error);
  }
};
// ✅ Verify Email
const verifyEmail = async (otp) => {
  try {
    const response = await fetch(`${backendUrl}/api/auth/verifyemail`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ otp }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error verifying email:", error);
  }
};
// ✅ Check Authentication (for persistent login)
const checkAuth = async () => {
  try {
    const response = await fetch(`${backendUrl}/api/auth/is-authenticated`, {
      method: "GET",
      credentials: "include",
    });
    const data = await response.json();
    console.log("Auth check response:", data);
    if (response.ok && data.success && data.user) {
      setIsAuthenticated(true);
      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
    } else {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
    }
  } catch (error) {
    console.error("Auth check failed:", error);
  }
};
  useEffect(() => {
    checkAuth();
  }, []);
  return (
    <AppContext.Provider
      value={{
        backendUrl,
        user,
        setUser,
        signupUser,
        loginUser,
        isAuthenticated,
        loading,
        setIsAuthenticated,
        logoutUser,
        sendVerificationOTP,
        verifyEmail,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
export const useAppContext = () => useContext(AppContext);
export default AppContextProvider;
