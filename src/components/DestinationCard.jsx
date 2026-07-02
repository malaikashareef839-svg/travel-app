function DestinationCard({
  placeName,
  country,
  budget,
  duration,
  season,
}) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 hover:scale-105 duration-300">

      <h2 className="text-2xl font-bold text-blue-700">
        {placeName}
      </h2>

      <p className="text-gray-600 mt-2">
        <span className="font-semibold">Country:</span> {country}
      </p>

      <p>
        <span className="font-semibold">Budget:</span> Rs. {budget}
      </p>

      <p>
        <span className="font-semibold">Duration:</span> {duration}
      </p>

      <p>
        <span className="font-semibold">Best Season:</span> {season}
      </p>

      <div className="mt-4">
        {budget < 50000 ? (
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
            Budget Friendly
          </span>
        ) : (
          <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm">
            Luxury Trip
          </span>
        )}
      </div>

    </div>
  );
}

export default DestinationCard;