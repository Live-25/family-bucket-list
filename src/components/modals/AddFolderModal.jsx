import { useState } from "react";

function AddFolderModal({ onClose, onAddFolder }) {
  const [folderName, setFolderName] = useState("");

  const handleSubmit = () => {
    if (!folderName.trim()) return;

    onAddFolder(folderName);
    setFolderName("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">
          Create New Folder
        </h2>

        <input
          type="text"
          placeholder="Enter folder name"
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
          className="
            w-full
            border
            border-gray-300
            rounded-xl
            px-4
            py-3
            outline-none
            focus:border-black
          "
        />

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="
              px-5
              py-2
              rounded-xl
              bg-black
              text-white
            "
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddFolderModal;