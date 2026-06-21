import { useState } from "react";
import { useForm } from "react-hook-form";
import "./TripForm.css";

function TripForm({ onResult }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      currency: "INR",
      travelType: "",
      transport: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (data) => {
    setLoading(true);
    setError(null);

    try {
     const res = await fetch(
  `${import.meta.env.VITE_API_URL}/mainpage/generate-itinerary`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await res.json();

      if (!result.success) {
        setError(result.message || "Something went wrong");
        return;
      }

      onResult(result.itinerary);
    } catch (err) {
      console.error(err);
      setError("Could not reach the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-card">
        <h1>ItinGen</h1>
        <p className="subtitle">
          Create personalized travel itineraries in seconds
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label>Traveling From</label>
            <input
              type="text"
              placeholder="Enter your city"
              {...register("fromLocation", { required: true })}
            />
          </div>

          <div className="input-group">
            <label>Destination</label>
            <input
              type="text"
              placeholder="Enter destination"
              {...register("destination", { required: true })}
            />
          </div>

          <div className="input-group">
            <label>Number of Days</label>
            <input
              type="number"
              min="1"
              placeholder="Enter days"
              {...register("days", { required: true, min: 1 })}
            />
          </div>

          <div className="input-group">
            <label>Budget</label>
            <div className="budget-container">
              <select {...register("currency", { required: true })}>
                <option value="INR">₹ INR</option>
                <option value="USD">$ USD</option>
                <option value="EUR">€ EUR</option>
                <option value="GBP">£ GBP</option>
                <option value="AED">د.إ AED</option>
              </select>
              <input
                type="number"
                min="100"
                placeholder="Enter budget"
                {...register("budget", { required: true, min: 100 })}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Travel Type</label>
            <select {...register("travelType", { required: true })}>
              <option value="">Select Travel Type</option>
              <option value="Solo">Solo</option>
              <option value="Family">Family</option>
              <option value="Friends">Friends</option>
              <option value="Couple">Couple</option>
            </select>
          </div>

          <div className="input-group">
            <label>Transport Preference</label>
            <select {...register("transport", { required: true })}>
              <option value="">Select Transport</option>
              <option value="Any">Any</option>
              <option value="Flight">Flight</option>
              <option value="Train">Train</option>
              <option value="Bus">Bus</option>
              <option value="Car">Car / Road Trip</option>
            </select>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? "Generating..." : "Generate Itinerary"}
          </button>
        </form>

        {error && <p style={{ color: "#ffb4b4", marginTop: "16px" }}>{error}</p>}
      </div>
    </div>
  );
}

export default TripForm;