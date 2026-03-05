import { useEffect } from "react";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { Navbar } from "@/components/Navbar";

import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Alerts from "./pages/Alerts";
import Chatbot from "./pages/Chatbot";
import FloodMap from "./pages/FloodMap";
import NotFound from "./pages/NotFound";

import {
  initializeBluetooth,
  requestPermissions,
  startScanning,
  sendSOS
} from "./bluetooth";

const queryClient = new QueryClient();

/* Protect routes if user profile not created */
function RequireProfile({ children }: { children: React.ReactNode }) {
  const profile = localStorage.getItem("floodguard_profile");

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function App() {

  /* Initialize Bluetooth when app starts */
  useEffect(() => {

    const setupBluetooth = async () => {

      try {

        await initializeBluetooth();

        await requestPermissions();

        await startScanning(() => {
          alert("🚨 FLOOD SOS RECEIVED");
        });

      } catch (error) {
        console.log("Bluetooth init error:", error);
      }

    };

    setupBluetooth();

  }, []);

  /* SOS button logic */
  const handleSOS = async () => {

    try {

      await sendSOS();

      alert("🚨 SOS SENT");

    } catch (error) {
      console.log("SOS error:", error);
    }

  };
  return (
    <QueryClientProvider client={queryClient}>

      <TooltipProvider>

        <Toaster />
        <Sonner />

        <BrowserRouter>

          {/* Floating SOS Button visible everywhere */}
          <div
            style={{
              position: "fixed",
              bottom: "20px",
              right: "20px",
              zIndex: 999
            }}
          >
            <button
              onClick={handleSOS}
              style={{
                padding: "15px 25px",
                fontSize: "16px",
                background: "red",
                color: "white",
                borderRadius: "8px",
                border: "none"
              }}
            >
              🚨 SOS
            </button>
          </div>

          <Routes>

            <Route path="/" element={<Splash />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route
              path="/dashboard"
              element={
                <RequireProfile>
                  <Navbar />
                  <Dashboard />
                </RequireProfile>
              }
            />

            <Route
              path="/alerts"
              element={
                <RequireProfile>
                  <Navbar />
                  <Alerts />
                </RequireProfile>
              }
            />

            <Route
              path="/chatbot"
              element={
                <RequireProfile>
                  <Navbar />
                  <Chatbot />
                </RequireProfile>
              }
            />

            <Route
              path="/flood-map"
              element={
                <RequireProfile>
                  <Navbar />
                  <FloodMap />
                </RequireProfile>
              }
            />

            <Route path="/onboarding" element={<Navigate to="/signup" replace />} />

            <Route path="/home" element={<Navigate to="/dashboard" replace />} />

            <Route path="*" element={<NotFound />} />

          </Routes>

        </BrowserRouter>

      </TooltipProvider>

    </QueryClientProvider>
  );
}

export default App;