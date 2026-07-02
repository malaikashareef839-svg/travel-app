import DestinationCard from "./components/DestinationCard";
import destinations from "./data/destinations";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-10 text-blue-800">
        Popular Travel Destinations
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            placeName={destination.placeName}
            country={destination.country}
            budget={destination.budget}
            duration={destination.duration}
            season={destination.season}
          />
        ))}

      </div>

    </div>
  );
}

export default App;
