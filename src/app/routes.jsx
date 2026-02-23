import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Login from "../features/auth/pages/Login";
import Unauthorized from "../features/auth/pages/UnAuthorized";

import Dashboard from "../features/dashboard/pages/Dashboard";
import Resources from "../features/resources/pages/Resources";
import MyBookings from '../features/bookings/pages/MyBookings'
import MyWaitList from '../features/waitlist/pages/MyWaitlist'
import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import DeskAssignmentsPage from "../features/deskAssignments/pages/DeskAssignmentPage"
export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="resources" element={<Resources />} />
        <Route path="my-bookings" element={<MyBookings />} />
        <Route path="my-waitlist" element={<MyWaitList />} />
<Route
  path="desk-assignments"
  element={<DeskAssignmentsPage />}
/>
      </Route>
    </Routes>
  );
}