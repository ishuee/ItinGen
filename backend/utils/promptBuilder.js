export const prompt = ({
  fromLocation,
  destination,
  days,
  travelType,
  transport,
  budget,
  currency
}) => {
  return `
You are a professional travel planner.

Return ONLY valid JSON. Do NOT include explanations or markdown.

Create a ${days}-day travel itinerary.

SOURCE: ${fromLocation}
DESTINATION: ${destination}

DETAILS:
- Travel type: ${travelType}
- Transport: ${transport}
- Budget: ${budget} ${currency}

OUTPUT FORMAT (STRICT JSON):

{
  "destination": "",
  "fromLocation": "",
  "hotels": [
    {
      "name": "",
      "tier": "Budget",
      "areaOrNeighborhood": "",
      "pricePerNight": "",
      "whyRecommended": ""
    }
  ],
  "days": [
    {
      "day": 1,
      "morning": "",
      "afternoon": "",
      "evening": "",
      "food": "",
      "estimatedCost": "",
      "tips": ""
    }
  ],
  "totalEstimatedCost": "",
  "summary": ""
}

RULES:
- Return ONLY JSON
- No text before or after
- No markdown
- Ensure valid JSON format
- "hotels" must contain exactly 3 realistic, well-known options near the destination, matched to the given budget and travel type
- "tier" must be one of: "Budget", "Mid-range", "Luxury" — choose tiers that make sense for the given budget, don't just repeat the same tier three times
- "pricePerNight" should be an approximate number in ${currency}, formatted like "₹2500" or "$45" depending on currency
- "whyRecommended" should be one short sentence (under 20 words) explaining the fit — e.g. proximity to attractions, value for budget, family-friendly, etc.
`;
};