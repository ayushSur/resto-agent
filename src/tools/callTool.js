import { getInventoryTool, getMenuTool } from "./index.js";

export async function callTool(call) {
    const { name } = call;

    if (name === "get_inventory") {
        return await getInventoryTool.invoke(call);
    } else if (name === "get_menu") {
        return await getMenuTool.invoke(call);
    } else {
        throw new Error(`Unknown tool: ${name}`);
    }

}