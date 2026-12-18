import fs from "fs";
import { SystemMessage, HumanMessage, AIMessage } from "langchain";

import { modelWithTools } from "./model.js";
import { callTool } from "./tools/callTool.js";

const runAgent = async () => {
  const systemInstructions = fs.readFileSync(
    "./src/data/systemInstruction.txt",
    "utf-8",
  );
  const messages = [new SystemMessage(systemInstructions)];

  const question = process.argv.slice(2).join(" ");

  messages.push(new HumanMessage(question));

  for (let i = 0; i <= 4; i++) {
    console.log("Calling model ....")
    const response = await modelWithTools.invoke(messages);

    messages.push(response);

    if (response.tool_calls && response.tool_calls.length > 0) {

     await response.tool_calls.reduce(async (acc, call) => {
        console.log(`Calling Tool: ${call.name}`);
        await acc;
        const toolResult = await callTool(call);
        messages.push(toolResult);
      }, Promise.resolve());

    } else {
        return response.content;
    }
  }
};

const result = await runAgent();
console.log("Final Result:", result);
