import { Outlet } from "react-router-dom";
import Navbar from "../shared/navigation/Navbar";
import Sidebar from "../shared/navigation/Sidebar";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Navbar />
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}