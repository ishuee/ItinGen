import { useState } from "react";
import TripForm from "./components/TripForm.jsx";
import ItineraryResults from "./components/ItineraryResults.jsx";
import "./App.css";

function App() {
  const [itinerary, setItinerary] = useState(null);

  const handleReset = () => setItinerary(null);

  return (
    <div className="app">
      {itinerary ? (
        <ItineraryResults itinerary={itinerary} onBack={handleReset} />
      ) : (
        <TripForm onResult={setItinerary} />
      )}
    </div>
  );
}

export default App;