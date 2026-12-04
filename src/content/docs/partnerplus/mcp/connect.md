---
title: Connect to the Partner+ MCP server
description: Add the Partner+ MCP server to Claude or ChatGPT, sign in, and choose what your assistant may do.
---

**Server URL:** `https://app.partnerplus.ai/mcp`, over Streamable HTTP.

You need a Partner+ account, as a vendor's staff or a partner organisation's member, in a workspace whose plan includes third-party agent
access. There is nothing to install and no API key: your assistant signs you in with OAuth the first time it connects.

## Connect from your assistant

### Claude

In Claude (claude.ai, the desktop app or the mobile app), add a custom connector with the URL `https://app.partnerplus.ai/mcp`, following
Anthropic's guide, [Get started with custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).
When you connect, Partner+ opens in your browser: sign in, then [choose what to allow](#choose-what-to-allow).

On a Team or Enterprise plan, an owner may need to add the connector for the organisation first.

### ChatGPT

Add `https://app.partnerplus.ai/mcp` as a custom MCP server with OAuth sign-in, following OpenAI's guide,
[Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt). Then sign
in to Partner+ and [choose what to allow](#choose-what-to-allow). Whether custom connectors are available, and who may add them, depends on
your ChatGPT plan and your workspace's settings.

### Other clients

Partner+ accepts sign-ins that return to `https://claude.ai`, `https://chatgpt.com`, `https://grok.com` or `https://www.cursor.com`. A
client that registers itself must list only addresses on those; a client that identifies itself by a Client ID Metadata Document must
return to one of them when you sign in. Clients that sign in through a local address on your computer, such as Claude Code, Codex or
Cursor's desktop app, are not supported yet.

## Choose what to allow

After you sign in, Partner+ asks what the assistant may do. Each workspace you work in as a vendor's staff, and each partner organisation
you belong to, is a card showing the permissions the assistant asked for, each in plain words, for example "Read registered deals" or "Raise
quotes, submit them, and approve or reject the ones awaiting review". A permission you cannot use there is shown but cannot be ticked. Tick
the permissions to allow on a card to include it; a card with none ticked is left out. Only workspaces whose plan includes third-party
agent access are offered.

The page names the assistant and the address its sign-in returns to, which must be one of the [addresses above](#other-clients), so you
can check who you are approving. Nothing is connected until you
approve. See every [tool and permission](/partnerplus/mcp/tools/).

## Disconnect

Open **Account › External AI agents** in Partner+ and disconnect the assistant. This revokes its access, and connecting it again means
approving it again.

## Troubleshooting

**The assistant cannot see a tool.** It is offered a tool only for the side you connected as (vendor or partner) and only if the connection
holds every permission the tool needs. Connect again and allow the permission.

**A tool is refused.** Each call is checked against your current membership, role and plan, as in the app, so a tool can be offered and still
be refused. Where the refusal is a missing permission in the workspace named, it says which of your other connected workspaces have it, if
any.

**Calls are refused for a minute.** Your assistants share one allowance: see [rate limits](/partnerplus/mcp/rate-limits/).

**Sign-in fails or does not return to the assistant.** Check that your client's OAuth redirect origin is one of the
[addresses above](#other-clients), and that you added the server URL exactly as shown.

## FAQs

**Which plans can use it?** Plans that include third-party agent access; at the time of writing, Free and Growth do. A workspace whose
plan does not include it is not offered when you connect.

**Does it work for partners as well as vendors?** Yes. A vendor's staff and a partner organisation's members each get the tools for their
side; someone who is both chooses which to connect.

**Can it act without me?** You authorise each connection yourself by signing in and approving it. After that, a client holding the
connection can call Partner+ as you without asking you again, always within the checks above, until you disconnect it or its sign-in
lapses. A plan that stops including third-party agent access stops new connections but does not remove existing ones: disconnect those
yourself.

**Where do I get help?** Email [hello@partnerplus.ai](mailto:hello@partnerplus.ai).
