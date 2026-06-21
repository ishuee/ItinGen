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

    res.status(500).json({
      success:false,
      message:"failed to generate itinerary",
    });
  }
};



  

export {generateItinerary};
