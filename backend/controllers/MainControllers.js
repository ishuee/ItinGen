import {generateTripPlan} from "../services/GeminiService.js";


const generateItinerary = async (req,res)=>{
  try { 
    const {
  fromLocation,
  destination,
  budget,
  currency,
  travelType,
  transport,
  days
} = req.body;

    if(!destination || !budget || !travelType || !days || !currency || !transport ||!fromLocation){
      return res.status(400).json({
        success:false,
        message:"All Fields are required",
      });
    }
    const itinerary = await generateTripPlan({
  fromLocation,
  destination,
  days,
  transport,
  travelType,
  budget,
  currency,
});
    res.status(200).json({
      success:true,
      itinerary,
    });
  }catch(err){
  console.error(err);

  if (err.status === 429 || err.message === "DAILY_LIMIT_REACHED") {
  return res.status(429).json({
    success: false,
    code: "DAILY_LIMIT_REACHED",
    message: "This demo has hit its daily limit for AI-generated itineraries. Please try again tomorrow, or reach out directly if you'd like a live walkthrough.",
  });
}

if (err.status === 503) {
  return res.status(503).json({
    success: false,
    code: "MODEL_BUSY",
    message: "Gemini is experiencing high demand right now. Please try again in a minute.",
  });
}

  res.status(500).json({
    success:false,
    message:"Something went wrong generating your itinerary. Please try again.",
    });
  }
};

export {generateItinerary};
