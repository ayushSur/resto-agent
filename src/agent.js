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

const question = process.argv.slice(2).join(" ");

const result = await agent.invoke({
  messages: [
    {
      role: "user",
      content: question,
    },
  ],
},{
    recursionLimit: 25
});

const { messages } = result;

console.log("Final Result:", messages[messages.length - 1].content);
