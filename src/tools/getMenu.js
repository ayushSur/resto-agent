import menu from "../data/menu.json" with { type: "json" };
import * as z from "zod";
import { tool } from "langchain";

async function getMenu() {
    // console.log("Fetching menu...");
    return menu;
}

export const getMenuTool = tool(
    async (_, config) => {
        config.writer?.("Fetching menu...");
        return await getMenu();
    },
    {
        name: "get_menu",
        description: "Fetch the complete menu.",
        schema: z.object({})
    }
)
