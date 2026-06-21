import "./ItineraryResults.css";

function ItineraryResults({ itinerary, onBack }) {
  return (
    <div className="results-page">
      <div className="results-inner">
        <button className="back-btn" onClick={onBack}>
          ← Plan another trip
        </button>

        <div className="results-header">
          <h1>{itinerary.destination}</h1>
          <p className="results-route">
            {itinerary.fromLocation} → {itinerary.destination}
          </p>
          <p className="results-summary">{itinerary.summary}</p>
        </div>

        <div className="days-grid">
          {itinerary.days.map((day) => (
            <div key={day.day} className="day-card">
              <div className="day-card__number">Day {day.day}</div>

              <div className="day-card__block">
                <span className="day-card__label">Morning</span>
                <p>{day.morning}</p>
              </div>
              <div className="day-card__block">
                <span className="day-card__label">Afternoon</span>
                <p>{day.afternoon}</p>
              </div>
              <div className="day-card__block">
                <span className="day-card__label">Evening</span>
                <p>{day.evening}</p>
              </div>
              <div className="day-card__block">
                <span className="day-card__label">Food</span>
                <p>{day.food}</p>
              </div>
              <div className="day-card__footer">
                <span className="day-card__cost">{day.estimatedCost}</span>
              </div>
              {day.tips && <p className="day-card__tip">💡 {day.tips}</p>}
            </div>
          ))}
        </div>

        <div className="results-total">
          <span>Total Estimated Cost</span>
          <strong>{itinerary.totalEstimatedCost}</strong>
        </div>
      </div>
    </div>
  );
}

export default ItineraryResults;