import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import express from "express";

const app = express();
app.use(express.json());

const server = new McpServer({
  name: "hello-world",
  version: "1.0.0",
});

server.tool("hello", { name: z.string().optional() }, async ({ name }) => ({
  content: [
    {
      type: "text",
      text: `Hello, ${name ?? "World"}!`,
    },
  ],
}));

app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/mcp", async (req, res) => {
  res.status(405).json({ error: "Method not allowed" });
});

app.delete("/mcp", async (req, res) => {
  res.status(405).json({ error: "Method not allowed" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`MCP server running on port ${PORT}`);
});
