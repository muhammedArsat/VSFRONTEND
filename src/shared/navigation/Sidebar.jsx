import { Link } from "react-router-dom";
import { navigationConfig } from "../../app/navigation.config";
import { useAuth } from "../../contexts/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  if (!user) return null;

  const allowedLinks = navigationConfig.filter((item) =>
    item.roles.includes(user.role)
  );

  return (
    <aside className="w-60 border-r p-4">
      <h2 className="font-bold mb-4">VertexSpace</h2>

      <div className="flex flex-col gap-2">
        {allowedLinks.map((item) => (
          <Link key={item.path} to={item.path}>
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}