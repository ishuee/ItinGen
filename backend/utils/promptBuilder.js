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
`;
};