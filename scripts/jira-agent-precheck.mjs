// Precheck for the "Jira article agent" Orca automation.
// Exits 0 (run the agent) only when a SecureLiving Jira ticket is In Progress
// and has not been picked up yet (no "ai-agent" label). Any other exit skips the run.
import { execFileSync } from "node:child_process";

const ORCA = process.env.ORCA_CLI_COMMAND || (process.platform === "win32" ? "orca.exe" : "orca");

const JQL =
  'project = SC AND status = "In Progress" AND (labels is EMPTY OR labels not in (ai-agent)) ORDER BY created ASC';

try {
  const out = execFileSync(ORCA, ["jira", "search", JQL, "--limit", "1", "--json"], {
    encoding: "utf8",
  });
  const res = JSON.parse(out);
  const issue = res?.ok && Array.isArray(res.result) ? res.result[0] : null;
  if (issue) {
    console.log(`Ticket ready: ${issue.key} ${issue.title}`);
    process.exit(0);
  }
  console.log("No new In Progress SC tickets.");
  process.exit(1);
} catch (err) {
  console.error(`Precheck failed: ${err.message}`);
  process.exit(2);
}
