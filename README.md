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

## Store pricing

For a paid listing, select pay per event in Apify Console and define a
`capture-row` event. The Actor records one event per exported capture and
respects the run's maximum charge. A lookup that returns zero captures records
zero capture events. Apify displays the configured price on the listing.

To simulate per-result billing locally, run
`ACTOR_TEST_PAY_PER_EVENT=true ACTOR_USE_CHARGING_LOG_DATASET=true npm start`
with fresh storage and the sample input above. Set `CRAWLEE_STORAGE_DIR` to
isolate the input and datasets for each run. The example exports two rows
and records two simulated charges in the `charging_log` dataset. Add
`ACTOR_MAX_TOTAL_CHARGE_USD=1` to verify that only one row is exported at the
SDK's simulated price of US$1 per event. Normal local runs do not charge.

## Support maintenance

If this tool helps your work, you can make a one-time contribution or support ongoing maintenance through [GitHub Sponsors](https://github.com/sponsors/defcron).

## Verify archive export files

Use this Actor to find dated captures and their replay URLs. If your team also
exports WARC files or keeps an offsite replica, the offline archive QA kit
checks inventory consistency, download integrity, and replica fixity. It runs
locally on Python and comes with synthetic examples.

- [Buy and download the kit for 49 USDC on Base](https://shieldz.cash/unlock/1mCav-DyAr2vAsrYRm7i).
- [Order the kit with WURK delivery for US$49](https://wurk.fun/store/7997da61-1b95-4cd3-8b48-0c32216172de). WURK's x402 checkout supports USDC on Base and Solana.
- [Request a scoped export and replay review](https://extension-release-review.defcronyke.workers.dev/#archive-replay-qa).
