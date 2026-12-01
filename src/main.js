import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { Actor, log } from "apify";

const endpoint = new URL(
  "https://archivedotorg-mcp-unofficial.defcronyke.workers.dev/mcp",
);
const captureEvent = "capture-row";

await Actor.main(async () => {
  const { url, limit = 10 } = (await Actor.getInput()) ?? {};
  if (typeof url !== "string" || !url.trim()) {
    throw new Error("Enter the absolute URL of a public web page.");
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    throw new Error("The capture limit must be an integer from 1 to 50.");
  }

  const client = new Client({ name: "wayback-capture-index", version: "0.1.0" });
  try {
    await client.connect(new StreamableHTTPClientTransport(endpoint));
    const result = await client.callTool({
      name: "wayback_search_captures",
      arguments: {
        url,
        limit,
        matchType: "exact",
        filters: ["statuscode:200"],
        collapse: ["timestamp:8"],
      },
    }, undefined, { timeout: 30000 });
    if (result.isError) {
      throw new Error("The Wayback lookup failed. Verify the URL or retry later.");
    }

    const data = result.structuredContent?.result;
    if (!Array.isArray(data?.captures) || typeof data.sourceUrl !== "string") {
      throw new Error("The Wayback lookup returned an unexpected result.");
    }
    if (data.captures.length > 0) {
      const rows = data.captures.map((capture) => ({
        capturedAtUtc: capture.timestamp,
        originalUrl: capture.original,
        replayUrl: capture.replayUrl,
        httpStatus: capture.statuscode,
        mimeType: capture.mimetype,
        sourceIndexUrl: data.sourceUrl,
      }));
      const { isPayPerEvent } = Actor.getChargingManager().getPricingInfo();
      if (isPayPerEvent) {
        const { chargedCount } = await Actor.pushData(rows, captureEvent);
        log.info("Finished Wayback lookup", { exports: chargedCount });
      } else {
        await Actor.pushData(rows);
        log.info("Finished Wayback lookup", { exports: rows.length });
      }
    } else {
      log.info("Finished Wayback lookup", { exports: 0 });
    }
  } finally {
    await client.close();
  }
});
