// Writes src/content/docs/partnerplus/mcp/tools.mdx from data/partnerplus-agent-tools.json, a snapshot of the tools and permissions the
// Partner+ MCP server offers (exported from the product's agent catalogue). Run `npm run generate` after refreshing the snapshot.
import { readFileSync, writeFileSync } from "node:fs";

const { scopes, tools } = JSON.parse(readFileSync(new URL("../data/partnerplus-agent-tools.json", import.meta.url), "utf8"));

const GROUPS = [
  ["Deals", ["deals"]],
  ["Quotes and signatures", ["quotes"]],
  ["Customers and contacts", ["customers"]],
  ["Products", ["products"]],
  ["Partners", ["partnerships"]],
  ["Incentives", ["incentives"]],
  ["Workspaces", ["workspaces"]],
];
const WHO = { vendor: "Vendor", partner: "Partner", any: "Vendor or partner" };
const family = (tool) => {
  const written = tool.scopes.find((scope) => scope.endsWith(":write")) ?? tool.scopes.at(-1);
  return written.split(":")[0];
};
// Where the product's own title reads unclearly out of context.
const TITLE_OVERRIDES = { list_workspaces: "List the workspaces and partner organisations this connection may act for" };
const titleOf = (tool) => {
  if (TITLE_OVERRIDES[tool.name]) return TITLE_OVERRIDES[tool.name];
  const { vendor, partner, account } = tool.titles ?? {};
  if (tool.capacity === "any" && vendor && partner && vendor !== partner) return `${vendor} (vendor) · ${partner} (partner)`;
  return vendor ?? partner ?? account ?? tool.title;
};
const cell = (text) => String(text).replace(/\|/g, "\\|");

// The tools that send, publish, delete or change access, or decide on someone else's work, each in plain words: what a reviewer of a
// connector, and a person approving one, most need to know. Every name must be a tool in the snapshot.
const CONSEQUENTIAL = [
  ["Send or notify", [
    ["send_quote_for_signature", "Emails each signer it names a link to sign an approved quote."],
    ["correct_signature_signer", "Has the signing service ask a signer again, at a corrected email address."],
    ["invite_partner", "Creates an invitation for a partner company and schedules its email."],
    ["register_deal", "Registers a deal and sends it to the vendor for review."],
    ["submit_quote", "Sends a quote to the vendor for review."],
    ["close_deal_won", "Marks a deal won, or asks the vendor to confirm it, depending on the deal's closing policy."],
    ["update_customers", "Corrects a customer; a partner's change goes to the vendor for review when the vendor or another partner has a contact at that customer."],
  ]],
  ["Publish or release", [
    ["publish_incentive_program", "Takes an incentive program live and enrols every partner eligible for it."],
    ["add_product", "Adds a product to the vendor's catalogue, its first version released."],
  ]],
  ["Delete, withdraw or cancel", [
    ["delete_customer_contacts", "Deletes contacts the caller's organisation owns at a customer. A partner left with no contact there it can read loses access to that customer."],
    ["commit_quote", "Accepts an approved quote, which can notify the vendor, and deletes the deal's other draft quotes."],
    ["withdraw_deal", "Withdraws one of the partner organisation's deals, and deletes its draft quotes."],
    ["change_deal", "Changes a deal, which can remove product lines from it."],
    ["cancel_signature_request", "Cancels a quote's signature request, so its signers can no longer sign. Can notify the sender if it surfaces an outcome, such as a request already completed."],
    ["recheck_signature_request", "Checks where a signature request stands, which can notify the sender when it records a new outcome, and can withdraw it after a delivery failure when nobody has signed."],
    ["withdraw_deal_close", "Withdraws a partner's request to close a deal as won."],
    ["withdraw_customer_change_request", "Withdraws a partner's change request on a customer."],
  ]],
  ["Change access", [
    ["assign_product", "Lets partner organisations sell a product, and enrols them in the active incentive programs that cover it."],
    ["invite_partner", "Invites a company to become a partner of the workspace."],
    ["record_customers", "Records customers; a partner recording one gets access to it."],
    ["record_customer_contacts", "Records contacts at a customer the partner can already see, giving its organisation read access to those contacts."],
    ["record_deal_customer", "Records a deal's customer, giving the partner access to that customer."],
    ["change_quote_signers", "Changes who will be asked to sign an approved quote, including removing or replacing signers."],
  ]],
  ["Approve or reject", [
    ["review_deal", "Approves or rejects a partner's submitted deal."],
    ["review_quote", "Approves or rejects a partner's submitted quote."],
    ["decide_customer_change_request", "Approves or rejects a partner's change to a customer record."],
    ["confirm_deal_close", "Confirms a partner's close won."],
    ["return_deal_close", "Returns a partner's close won, leaving the deal open."],
    ["lose_deal_close", "Turns down a partner's close won and marks the deal lost."],
  ]],
];
const known = new Set(tools.map((tool) => tool.name));
const missing = CONSEQUENTIAL.flatMap(([, rows]) => rows.map(([name]) => name)).filter((name) => !known.has(name));
if (missing.length > 0) throw new Error(`not tools of the snapshot: ${missing.join(", ")}`);

const grouped = new Set(GROUPS.flatMap(([, families]) => families));
const ungrouped = tools.filter((tool) => !grouped.has(family(tool)));
if (ungrouped.length > 0) throw new Error(`no group for: ${ungrouped.map((tool) => tool.name).join(", ")}`);

let md = `---
title: Tools
description: Every tool the Partner+ MCP server offers, who can use it, and the permissions it needs.
---

{/* Generated by scripts/generate-partnerplus-tools.mjs from data/partnerplus-agent-tools.json. Edit those, not this page. */}

The server offers ${tools.length} tools. A client is offered a tool for the side you connected as (**Vendor** tools for a vendor's staff,
**Partner** tools for a partner organisation's people, tools for both as whichever you are in the workspace named) when the connection holds
every permission it needs. Each call is still checked against your current membership, role and plan, as in the app.

## Tools that send, publish, delete or change access

These do more than read: they email or notify people, release or publish something, delete or withdraw something, change who can see or do
what, or decide on someone else's work. Each needs a write permission you approved and a role that allows it.

Decisions, closes, deal withdrawals, withdrawals of close-won requests, product assignments and program enrolments can also notify the people they concern, in Partner+ and, depending
on each person's notification settings, by email. No tool makes payments; closing a deal as won (\`close_deal_won\`, or the vendor's
\`confirm_deal_close\`) can award incentive credits the partner earned, added to its credit balance.

`;
for (const [label, rows] of CONSEQUENTIAL) {
  md += `**${label}**\n\n| Tool | What it does |\n| --- | --- |\n`;
  for (const [name, what] of rows) md += `| \`${name}\` | ${cell(what)} |\n`;
  md += "\n";
}
md += `## All tools\n\n`;
for (const [label, families] of GROUPS) {
  const inGroup = tools.filter((tool) => families.includes(family(tool)));
  if (inGroup.length === 0) continue;
  md += `### ${label}\n\n| Tool | For | What it does | Permissions |\n| --- | --- | --- | --- |\n`;
  for (const tool of inGroup) {
    md += `| \`${tool.name}\` | ${WHO[tool.capacity] ?? tool.capacity} | ${cell(titleOf(tool))} | ${tool.scopes.map((s) => `\`${s}\``).join(", ")} |\n`;
  }
  md += "\n";
}
md += `## Permissions\n\nWhat you are asked to approve on the consent screen, in its words.\n\n| Permission | What it allows |\n| --- | --- |\n`;
for (const [scope, sentence] of Object.entries(scopes)) md += `| \`${scope}\` | ${cell(sentence)} |\n`;
writeFileSync(new URL("../src/content/docs/partnerplus/mcp/tools.mdx", import.meta.url), md);
console.log(`wrote ${tools.length} tools and ${Object.keys(scopes).length} permissions`);
