import { createAgent } from "langchain";
import fs from "fs";
import dotenv from "dotenv";
import { ChatGoogle } from "@langchain/google";

import { getInventoryTool, getMenuTool } from "./tools/index.js";

dotenv.config();

const systemPrompt = fs.readFileSync(
  "./src/data/systemInstruction.txt",
  "utf-8",
);

const agent = createAgent({
  model: new ChatGoogle({ model: "gemini-3.5-flash-lite" }),
  tools: [getInventoryTool, getMenuTool],
  systemPrompt,
});

const question = process.argv[2] || "What is the menu?";

// const result = await agent.invoke(
//   {
//     messages: [
//       {
//         role: "user",
//         content: question,
//       },
//     ],
//   },
//   {
//     recursionLimit: 25,
//   },
// );

// const { messages } = result;

// console.log("Final Result:", messages[messages.length - 1].content);

for await (const [streamMode, chunk] of await agent.stream(
  {
    messages: [
      {
        role: "user",
        content: question,
      },
    ],
  },
  { streamMode: ["updates", "custom"] },
)) {

  if(streamMode === "custom") {
    console.log("[Working]:", chunk);
  }

  if(streamMode === "updates" && chunk?.tools?.messages?.length > 0) {
    const { tools: { messages } } = chunk;
    const { name } = messages[0];
    console.log(`[Tool response]: Received ${name} tool response`);
  }

  if(streamMode === "updates" && chunk.model_request?.messages?.length > 0) {
    const { model_request: { messages } } = chunk;
    const message = messages[0];

    if(message?.tool_calls?.length > 0) {
      console.log(`\n[Tool Calls]: calling ${message.tool_calls.length} tools`);
      message.tool_calls.forEach((toolCall) => {
        console.log("[Tool Call]: calling ", toolCall.name);
      });
    }

    else if (!message.tool_call_id) {
        let response = message.content;

        if(Array.isArray(message.content)){
          response = message.content.map((m) => m.text).join("");
        }

        console.log("\n", response);
    }
   
  }
}
