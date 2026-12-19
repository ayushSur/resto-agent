import inventory from "../data/inventory.json"  with { type: "json" };
import * as z from "zod";
import { tool } from "langchain";

async function getInventory(itemId) {
    // console.log(`Fetching inventory for item: ${itemId}`);
    return inventory[itemId] || 0;
}

export const getInventoryTool = tool(
    async ({ itemId }, config) => {
    config.writer?.(`Fetching inventory for item: ${itemId}`);    
    return await getInventory(itemId)
    },
    {
        name: "get_inventory",
        description: "Fetch the inventory count for a specific item by its ID.",
        schema: z.object({
            itemId: z.string()
        })
    }
)


