import { useAuth } from "../../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="border-b p-4 flex justify-between">
      <span>{user?.name}</span>
      <button onClick={logout}>Logout</button>
    </div>
  );
}