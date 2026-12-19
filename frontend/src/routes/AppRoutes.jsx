import { BrowserRouter, Routes, Route } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

import Dashboard from "../pages/Dashboard/Dashboard";
import Problems from "../pages/Problems/Problems";
import ProblemDetails from "../pages/ProblemDetails/ProblemDetails";
import Resume from "../pages/Resume/Resume";
import AI from "../pages/AI/AI";
import Interview from "../pages/Interview/Interview";
import Contest from "../pages/Contest/Contest";
import Profile from "../pages/Profile/Profile";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public home */}
                <Route path="/" element={<Home />} />

                {/* Auth routes */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                {/* Protected dashboard routes */}
                <Route
                    element={
                        <ProtectedRoute>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/problems" element={<Problems />} />
                    <Route path="/problems/:id" element={<ProblemDetails />} />
                    <Route path="/resume" element={<Resume />} />
                    <Route path="/ai" element={<AI />} />
                    <Route path="/interview" element={<Interview />} />
                    <Route path="/contest" element={<Contest />} />
                    <Route path="/profile" element={<Profile />} />
                </Route>
                <Route path="*" element={<main className="p-10"><h1>Page unavailable</h1><a href="/" className="text-emerald-300">Return home</a></main>} />
            </Routes>
        </BrowserRouter>
    );
}
