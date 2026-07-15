import { useNavigate } from "react-router-dom";

function DashboardCard({
  title,
  description,
  emoji,
  route,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(route)}
      className="
        bg-white
        rounded-2xl
        shadow-sm
        p-10
        cursor-pointer
        hover:shadow-md
        transition
      "
    >
      <div className="text-5xl mb-4">
        {emoji}
      </div>

      <h2 className="text-2xl font-semibold">
        {title}
      </h2>

      <p className="text-gray-500 mt-3">
        {description}
      </p>
    </div>
  );
}

export default DashboardCard;