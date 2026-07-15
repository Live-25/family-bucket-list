function ItemCard({ item, onClick }) {
  return (
    <div
      onClick={() => onClick(item)}
      className="
        bg-white
        rounded-3xl
        p-6
        border
        border-gray-100
        shadow-sm
        hover:shadow-xl
        hover:-translate-y-1
        transition
        cursor-pointer
      "
    >
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {item.name}
          </h2>

          <p className="text-gray-500 mt-3 leading-relaxed">
            {item.description || "No description"}
          </p>
        </div>

        <div>
          {item.visited ? (
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              Visited
            </span>
          ) : (
            <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium">
              Pending
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemCard;