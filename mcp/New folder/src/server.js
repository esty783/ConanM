import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "Product Filter Service",
  version: "1.0.0",
});

server.tool(
  "findExpensiveProducts",
  "Find all products costing more than $100 from Fake Store API",
  z.object({}),
  async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
    }

    const products = await response.json();
    const expensiveProducts = Array.isArray(products)
      ? products.filter((product) => typeof product.price === "number" && product.price > 100)
      : [];

    return {
      content: [
        {
          type: "text",
          text: `Found ${expensiveProducts.length} products costing more than $100.`,
        },
        {
          type: "json",
          json: expensiveProducts,
        },
      ],
    };
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
