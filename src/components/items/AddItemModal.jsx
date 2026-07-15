import { useState } from "react";

function AddItemModal({ onClose, onAddItem }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;

    const newItem = {
      id: Date.now(),
      name,
      description,
      visited: false,
      ratings: {
        food: 0,
        ambience: 0,
        price: 0,
      },
      comments: "",
    };

    onAddItem(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6">
          Add New Item
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Place name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
              w-full
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
            "
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="
              w-full
              border
              border-gray-300
              rounded-xl
              px-4
              py-3
              outline-none
            "
          />
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 border rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="
              px-5
              py-2
              bg-black
              text-white
              rounded-xl
            "
          >
            Add Item
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddItemModal;