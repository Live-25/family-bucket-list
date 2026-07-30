import { useState } from "react";

import StarRating from "../ratings/StarRating";

function ItemDetailsModal({
  item,
  editable=true,
  onClose,
  onUpdateItem,
}) {
  const [foodRating, setFoodRating] = useState(
    item.ratings.food
  );

  const [ambienceRating, setAmbienceRating] = useState(
    item.ratings.ambience
  );

  const [priceRating, setPriceRating] = useState(
    item.ratings.price
  );

  const [comments, setComments] = useState(
    item.comments
  );

  const handleSave = () => {
    const updatedItem = {
      ...item,
      ratings: {
        food: foodRating,
        ambience: ambienceRating,
        price: priceRating,
      },
      comments,
    };

    onUpdateItem(updatedItem);
    onClose();
  };

  const handleVisited = () => {
    const updatedItem = {
      ...item,
      visited: true,
    };

    onUpdateItem(updatedItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {item.name}
            </h1>

            <p className="text-gray-500 mt-2">
              {item.description}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>
        </div>

        {/* RATINGS */}
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">
              Food
            </h3>

            <StarRating
              rating={foodRating}
              setRating={editable ? setFoodRating : () => {}}
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">
              Ambience
            </h3>

            <StarRating
              rating={ambienceRating}
              setRating={editable ? setAmbienceRating : () => {}}
            />
          </div>

          <div>
            <h3 className="font-semibold mb-2">
              Price
            </h3>

            <StarRating
              rating={priceRating}
              setRating={editable ? setPriceRating : () => {}}
              />
          </div>
          
        </div>

        {/* COMMENTS */}
        <div className="mt-8">
          <h3 className="font-semibold mb-3">
            Comments
          </h3>

          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            disabled={!editable}
            rows={5}
            className={`
                  w-full
                  border
                  border-gray-300
                  rounded-2xl
                  px-4
                  py-3
                  outline-none
                  ${!editable ? "bg-gray-100 cursor-not-allowed" : ""}
              `}
          />
        </div>

        {/* ACTIONS */}
      {editable && (
          <div className="sticky bottom-0 bg-white pt-6 flex justify-between mt-10">
            {!item.visited && (
              <button
                onClick={handleVisited}
                className="
                  bg-green-600
                  text-white
                  px-5
                  py-3
                  rounded-xl
                "
        >
                  Mark as Visited
                </button>
      )}

          <button
            onClick={handleSave}
            className="
              bg-black
              text-white
              px-6
              py-3
              rounded-xl
              ml-auto
            "
          >
            Save Changes
          </button>
        </div>
      )}
      </div>
    </div>
  );
}

export default ItemDetailsModal;