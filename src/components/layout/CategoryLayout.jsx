import Navbar from "./Navbar";
import FolderCard from "../cards/FolderCard";
import AddFolderModal from "../modals/AddFolderModal";
import { useAppContext } from "../../context/AppContext";
import { useState } from "react";

function CategoryLayout({ title }) {
  const {
    foodFolders,
    setFoodFolders,
    travelFolders,
    setTravelFolders,
  } = useAppContext();

  const folders =
    title === "Food"
      ? foodFolders
      : travelFolders;

  const setFolders =
    title === "Food"
      ? setFoodFolders
      : setTravelFolders;
  
  const [showModal, setShowModal] = useState(false);

  const handleAddFolder = (folderName) => {
    const newFolder = {
  id: Date.now(),
  name: folderName,
  category: title,
  items: [],
};

    setFolders((prev) => [...prev, newFolder]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-5xl font-bold text-gray-900">
              {title}
            </h1>

            <p className="text-gray-500 mt-3">
              Organize your folders and bucket lists.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="
              bg-black
              text-white
              px-6
              py-3
              rounded-xl
              hover:opacity-90
            "
          >
            + Add Folder
          </button>
        </div>

        {/* FOLDER GRID */}
        {folders.length === 0 ? (
          <div className="text-center py-32">
            <h2 className="text-2xl font-semibold text-gray-700">
              No folders created yet
            </h2>

            <p className="text-gray-500 mt-3">
              Create your first folder to begin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {folders.map((folder) => (
              <FolderCard
                key={folder.id}
                folder={folder}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <AddFolderModal
          onClose={() => setShowModal(false)}
          onAddFolder={handleAddFolder}
        />
      )}
    </div>
  );
}

export default CategoryLayout;