# Wayback Capture Index

An Apify Actor that turns a public URL into a dataset of Wayback Machine capture dates and replay links. It uses the [unofficial Internet Archive MCP service](https://archivedotorg-mcp-unofficial.defcronyke.workers.dev/) and filters for indexed HTTP 200 captures. The upstream day filter collapses adjacent entries with the same UTC date. Index records describe archived responses. Replay availability can change independently.

## Run locally

Use Node.js 22 or newer. From this directory, run:

```sh
npm ci
mkdir -p storage/key_value_stores/default
printf '%s\n' '{"url":"https://example.com/","limit":2}' > storage/key_value_stores/default/INPUT.json
npm start
```

Find rows in `storage/datasets/default/`. Each includes the 14-digit UTC capture timestamp, original URL, replay URL, indexed status and MIME type, and the CDX query URL. Use a fresh storage directory for independent runs.

The example produced two capture rows on November 29, 2026, including [the January 20, 2002 capture](https://web.archive.org/web/20020120142510/http://example.com:80/). The run was verified both locally and in the Apify Node 22 base image.

Contact [Jeremy Carter](mailto:jeremy@jeremycarter.ca).
