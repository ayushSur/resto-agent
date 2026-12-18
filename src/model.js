import { ChatGoogle } from "@langchain/google";
import dotenv from "dotenv";

import { getInventoryTool, getMenuTool } from "./tools/index.js";

dotenv.config();

export const model = new ChatGoogle({
  model: 'gemini-3.5-flash-lite',
});

export const modelWithTools = model.bindTools([
  getInventoryTool,
  getMenuTool
]);