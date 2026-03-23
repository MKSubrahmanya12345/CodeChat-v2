import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import WizardPage from "./pages/WizardPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import { useAuthStore } from "./store/useAuthStore";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

const App = () => {
    // Standard MERN auth integration
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth && !authUser)
    return (
      <div className="flex items-center justify-center h-screen bg-base-100 italic opacity-50">
        <Loader className="size-10 animate-spin" />
        <span className="ml-2">Bootstrapping CodeChat v2...</span>
      </div>
    );

  return (
    <div className="min-h-screen bg-base-100 text-base-content font-mono overflow-x-hidden">
      <Navbar />

      <Routes>
        <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
        <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/wizard" element={authUser ? <WizardPage /> : <Navigate to="/login" />} />
      </Routes>

      <Toaster position="bottom-right" />
    </div>
  );
};

export default App;
