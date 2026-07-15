import { Folder } from "lucide-react";
import { useNavigate } from "react-router-dom";

function FolderCard({ folder }) {
  const navigate = useNavigate();

  const handleOpenFolder = () => {
navigate(`/folder/${folder.category}/${folder.id}`);
  };

  return (
    <div
      onClick={handleOpenFolder}
      className="
        bg-white
        rounded-2xl
        p-6
        shadow-sm
        border border-gray-200
        hover:shadow-lg
        transition
        cursor-pointer
      "
    >
      <Folder size={40} className="text-yellow-500 mb-4" />

      <h2 className="text-xl font-semibold text-gray-800">
        {folder.name}
      </h2>
    </div>
  );
}

export default FolderCard;