#!/usr/bin/env node
import * as dotenv from "dotenv";

dotenv.config({ override: true });

function getMessagesUrl() {
  const baseUrl = (process.env.ANTHROPIC_BASE_URL || "").replace(/\/$/, "");
  if (!baseUrl) {
    throw new Error("Missing ANTHROPIC_BASE_URL");
  }
  return baseUrl.endsWith("/messages") ? baseUrl : `${baseUrl}/messages`;
}

export default {
  messages: {
    create: async function create(request) {
      console.log("Testing API connection...");
      const headers = {
        [process.env.API_KEY_HEADER || "x-api-key"]:
          process.env.ANTHROPIC_API_KEY,
        "content-type": "application/json",
      };
      if (process.env.ANTHROPIC_API_VERSION) {
        headers["anthropic-version"] = process.env.ANTHROPIC_API_VERSION;
      }

      const response = await fetch(
        getMessagesUrl(),
        {
          method: "POST",
          headers,
          body: JSON.stringify(request),
        },
      );

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`API error: ${response.status} ${text}`);
      }

      const data = await response.json();
      return data;
      console.log("Success! Response:", data.content[0].text);
    },
  },
};

// const response = await client.messages.create({
//   model: MODEL,
//   system: SYSTEM,
//   messages,
//   tools: TOOLS,
//   max_tokens: 8000,
// });
// test().catch(console.error);
