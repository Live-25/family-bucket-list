import { useNavigate } from "react-router-dom";

function FamilyMemberCard({ user }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/family/${user.uid}`)}
      className="
        bg-white
        rounded-2xl
        shadow-sm
        hover:shadow-md
        transition
        cursor-pointer
        p-6
      "
    >
      <div className="flex items-center gap-4">

        <div
          className="
            w-14
            h-14
            rounded-full
            bg-gray-200
            flex
            items-center
            justify-center
            text-xl
            font-bold
          "
        >
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            {user.name}
          </h2>

          <p className="text-gray-500">
            {user.email}
          </p>
        </div>

      </div>
    </div>
  );
}

export default FamilyMemberCard;