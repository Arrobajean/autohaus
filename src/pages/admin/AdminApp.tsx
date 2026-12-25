import { Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "@/components/routing/ProtectedRoute";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import AdminLayout from "./Layout/Layout";
import CarForm from "./pages/CarForm";
import CarsList from "./pages/Cars";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import UsersList from "./pages/Users";

/** Panel de gestión del concesionario (rutas bajo `/admin`). */
export default function AdminApp() {
  return (
    <AuthProvider>
      <Toaster />
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="cars" element={<CarsList />} />
            <Route path="cars/new" element={<CarForm />} />
            <Route path="cars/:id" element={<CarForm />} />
            <Route path="users" element={<UsersList />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}
