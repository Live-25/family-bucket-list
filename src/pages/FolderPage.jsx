import { useState , useEffect} from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Navbar from "../components/layout/Navbar";
import AddItemModal from "../components/items/AddItemModal";
import ItemCard from "../components/items/ItemCard";
import ItemDetailsModal from "../components/items/ItemDetailsModal";
import { subscribeToFamilyBucketData } from "../services/familyBucketService";

function FolderPage() {
  const { category, folderId } =
    useParams();

  const {
  foodFolders,
  setFoodFolders,
  travelFolders,
  setTravelFolders,
} = useAppContext();

const { uid } = useParams();

const editable = !uid;
const [familyFoodFolders, setFamilyFoodFolders] = useState([]);
const [familyTravelFolders, setFamilyTravelFolders] = useState([]);
useEffect(() => {
  if (!uid) return;

  const unsubscribe = subscribeToFamilyBucketData(
    uid,
    (data) => {
      setFamilyFoodFolders(data.foodFolders || []);
      setFamilyTravelFolders(data.travelFolders || []);
    }
  );

  return unsubscribe;
}, [uid]);

const isFood = category.toLowerCase() === "food";

const folders = uid
  ? (
      isFood
        ? familyFoodFolders
        : familyTravelFolders
    )
  : (
      isFood
        ? foodFolders
        : travelFolders
    );
const setFolders = isFood
  ? setFoodFolders
  : setTravelFolders;

  const folder = folders.find(
    (f) => String(f.id) === folderId
  );

  const items = folder?.items || [];
 

  const [activeTab, setActiveTab] = useState("pending");

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [selectedItem, setSelectedItem] =
    useState(null);

  const handleAddItem = (newItem) => {
  const updatedFolders = folders.map((f) => {
    if (String(f.id) === folderId) {
      return {
        ...f,
        items: [...f.items, newItem],
      };
    }

    return f;
  });

  setFolders(updatedFolders);
};

  const handleUpdateItem = (updatedItem) => {
  const updatedFolders = folders.map((f) => {
    if (String(f.id) === folderId) {
      return {
        ...f,
        items: f.items.map((item) =>
          item.id === updatedItem.id
            ? updatedItem
            : item
        ),
      };
    }

    return f;
  });

  setFolders(updatedFolders);
};

  const filteredItems = items.filter((item) =>
    activeTab === "pending"
      ? !item.visited
      : item.visited
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-8 py-12">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
  <p className="text-gray-400 font-medium mb-2">
    {category} / Bucket List
  </p>

  <h1 className="text-5xl font-bold text-gray-900">
    {folder?.name}
  </h1>

  <div className="flex gap-6 mt-4 text-sm text-gray-500">
    <span>
      Pending: {
        items.filter((item) => !item.visited).length
      }
    </span>

    <span>
      Visited: {
        items.filter((item) => item.visited).length
      }
    </span>
  </div>
</div>
{editable && (
    <button
        onClick={() => setShowAddModal(true)}
            className="
              bg-black
              text-white
              px-6
              py-3
              rounded-xl
            "
    >
        + Add Item
    </button>
)}
          
        </div>

        {/* TABS */}
        <div className="flex gap-4 mt-10 mb-8">
              <button
                onClick={() => setActiveTab("pending")}
                className={`
                  px-6
                  py-3
                  rounded-2xl
                  font-medium
                  transition
                  ${
                    activeTab === "pending"
                      ? "bg-black text-white shadow-md"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"
                  }
                `}
              >
                Pending
              </button>

              <button
                      onClick={() => setActiveTab("visited")}
                      className={`
                        px-6
                        py-3
                        rounded-2xl
                        font-medium
                        transition
                        ${
                          activeTab === "visited"
                            ? "bg-black text-white shadow-md"
                            : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"
                        }
                      `}
                    >
                      Visited
              </button>
        </div>

        {/* ITEMS */}
        <div className="space-y-5">
          {filteredItems.length === 0 ? (
            <div className="text-center py-28 bg-white rounded-3xl border border-dashed border-gray-300">
                  <div className="text-6xl mb-5">
                    ✨
                  </div>

                  <h2 className="text-2xl font-bold text-gray-800">
                    No items yet
                  </h2>

                  <p className="text-gray-500 mt-3">
                    Start building your bucket list.
                  </p>
              </div>
          ) : (
            filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onClick={setSelectedItem}
              />
            ))
          )}
        </div>
      </div>

      {/* ADD ITEM MODAL */}
      {editable && showAddModal && (
        <AddItemModal
          onClose={() => setShowAddModal(false)}
          onAddItem={handleAddItem}
        />
      )}

      {/* DETAILS MODAL */}
      {selectedItem && (
        <ItemDetailsModal
          item={selectedItem}
          editable={editable}
          onClose={() => setSelectedItem(null)}
          onUpdateItem={handleUpdateItem}
        />
      )}
    </div>
  );
}

export default FolderPage;