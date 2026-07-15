import { useNavigate } from "react-router-dom";

function CategoryCard({ title, description, route, emoji }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(route)}
      className="
        cursor-pointer
        bg-white
        rounded-3xl
        shadow-md
        hover:shadow-xl
        transition
        p-8
        w-full
        max-w-sm
        border border-gray-100
      "
    >
      <div className="text-5xl mb-5">
        {emoji}
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        {title}
      </h2>

      <p className="text-gray-500 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default CategoryCard;