const asyncHandler = require("../utils/asyncHandler");
const Property = require("../models/Property");

const USE_MOCK_AI = process.env.USE_MOCK_AI === "true" || !process.env.OPENAI_API_KEY;

// Lazily require OpenAI only when needed, so the app still boots without the package
// misconfigured when running in mock mode.
let openaiClient = null;
const getOpenAIClient = () => {
  if (!openaiClient) {
    const OpenAI = require("openai");
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
};

/**
 * Very small rule-based parser used in mock mode so the AI search feature
 * still works end-to-end without an OpenAI key. Understands things like:
 * "2BHK under 60 lakh in Pune", "3 bedroom villa in Mumbai for rent"
 */
const mockParseQuery = (message) => {
  const filters = {};
  const text = message.toLowerCase();

  const bhkMatch = text.match(/(\d+)\s*bhk/);
  if (bhkMatch) filters.bhk = Number(bhkMatch[1]);

  const priceMatch = text.match(/(\d+(\.\d+)?)\s*(lakh|lac|crore|cr)/);
  if (priceMatch) {
    let value = parseFloat(priceMatch[1]);
    if (priceMatch[3].startsWith("cr")) value *= 10000000;
    else value *= 100000;
    filters.maxPrice = value;
  }

  const cities = ["pune", "mumbai", "kolhapur", "bangalore", "delhi", "hyderabad", "chennai"];
  const cityFound = cities.find((c) => text.includes(c));
  if (cityFound) filters.city = cityFound.charAt(0).toUpperCase() + cityFound.slice(1);

  const types = ["apartment", "villa", "house", "office", "plot"];
  const typeFound = types.find((t) => text.includes(t));
  if (typeFound) filters.type = typeFound;

  if (text.includes("rent")) filters.listingType = "rent";
  else if (text.includes("sale") || text.includes("buy")) filters.listingType = "sale";

  return filters;
};

// @desc    Conversational AI property search
// @route   POST /api/ai/recommend
// @access  Public
// Body: { message: "I want a 2BHK under 60 lakh in Pune" }
const recommendProperties = asyncHandler(async (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    res.status(400);
    throw new Error("Please describe what kind of property you're looking for");
  }

  let filters;
  let assistantReply;

  if (USE_MOCK_AI) {
    filters = mockParseQuery(message);
    assistantReply = buildMockReply(filters);
  } else {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You extract real estate search filters from a user's message and reply ONLY with strict JSON " +
            'in the shape {"city": string|null, "type": "apartment"|"villa"|"house"|"office"|"plot"|null, ' +
            '"listingType": "sale"|"rent"|null, "bhk": number|null, "maxPrice": number|null, "reply": string}. ' +
            "The 'reply' field is one short, friendly sentence to show the user. Do not include markdown fences.",
        },
        { role: "user", content: message },
      ],
      response_format: { type: "json_object" },
    });

    const parsed = JSON.parse(completion.choices[0].message.content);
    assistantReply = parsed.reply;
    filters = parsed;
    delete filters.reply;
  }

  const query = {};
  if (filters.city) query["location.city"] = new RegExp(filters.city, "i");
  if (filters.type) query.type = filters.type;
  if (filters.listingType) query.listingType = filters.listingType;
  if (filters.bhk) query.bhk = filters.bhk;
  if (filters.maxPrice) query.price = { $lte: filters.maxPrice };

  const properties = await Property.find(query).limit(9);

  res.json({
    success: true,
    mockMode: USE_MOCK_AI,
    reply: assistantReply,
    filtersUsed: filters,
    data: properties,
  });
});

const buildMockReply = (filters) => {
  const parts = [];
  if (filters.bhk) parts.push(`${filters.bhk}BHK`);
  if (filters.type) parts.push(filters.type);
  if (filters.city) parts.push(`in ${filters.city}`);
  if (filters.maxPrice) parts.push(`under ₹${(filters.maxPrice / 100000).toFixed(0)} lakh`);
  if (filters.listingType) parts.push(`for ${filters.listingType}`);

  if (parts.length === 0) {
    return "Tell me a bit more — for example a city, budget, or number of bedrooms — and I'll find great matches!";
  }
  return `Here are some great matches I found: ${parts.join(" ")}.`;
};

module.exports = { recommendProperties };
