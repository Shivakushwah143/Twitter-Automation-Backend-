// agent.js
require("dotenv").config();
const OpenAI = require("openai");
const { getWeather } = require("./weather");

if (!process.env.OPENAI_API_KEY) {
  console.error("❌ Missing OPENAI_API_KEY in .env");
  process.exit(1);
}

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function runWeatherAgent(city) {
  const messages = [
    {
      role: "system",
      content: "You are a concise weather assistant. Use tools if needed.",
    },
    {
      role: "user",
      content: `Get me the weather for ${city}.`,
    },
  ];

  const tools = [
    {
      type: "function",
      function: {
        name: "getWeather",
        description: "Get real-time weather details for a city (no key).",
        parameters: {
          type: "object",
          properties: {
            city: { type: "string" },
          },
          required: ["city"],
        },
      },
    },
  ];

  // 1) Ask model — it may request the tool
  const first = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    tools,
    tool_choice: "auto",
  });

  const assistantMsg = first.choices[0].message;
  const toolCall = assistantMsg.tool_calls?.[0];

  if (!toolCall) {
    console.log(assistantMsg.content || "No response");
    return;
  }

  // 2) Execute the tool if requested
  let toolResult;
  try {
    const args = JSON.parse(toolCall.function.arguments);
    toolResult = await getWeather(args.city);
  } catch (err) {
    console.error("Tool error:", err.message);
    return;
  }

  // 3) Send tool result back for final answer
  const second = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      ...messages,
      assistantMsg,
      {
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(toolResult),
      },
    ],
  });

  console.log(second.choices[0].message.content);
}

// CLI: node agent.js "New York"
const city = process.argv.slice(2).join(" ") || "Delhi";
runWeatherAgent(city).catch((e) => {
  console.error("Agent crashed:", e);
});
