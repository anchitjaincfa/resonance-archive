#!/usr/bin/env node
import { readFileSync } from "node:fs";
const fail = message => { console.error(`::error title=main-guard::${message}`); process.exitCode=1; };
const name=process.env.GITHUB_EVENT_NAME, path=process.env.GITHUB_EVENT_PATH;
if (!name) { console.log("Local run: event checks skipped."); process.exit(0); }
if (name!=="pull_request" || !path) fail("Must run from a pull_request event.");
else {
  const event=JSON.parse(readFileSync(path,"utf8"));
  if (event.pull_request?.base?.ref!=="main") fail("PR base must be main.");
  if (event.pull_request?.head?.ref==="main") fail("PR head cannot be main.");
  if (event.repository?.visibility!==(process.env.EXPECTED_VISIBILITY||"private")) fail("Repository must remain private.");
}
if (!process.exitCode) console.log("Main branch invariants passed.");
