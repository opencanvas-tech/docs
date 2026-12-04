---
title: Rate limits
description: How many calls your assistants can make to the Partner+ MCP server.
---

All of a person's connections share one counter: one assistant using the allowance leaves less for that person's others, but never for a
colleague's.

Each call's ceiling is the plan's agent requests a minute, the highest among the workspaces of the connection making it, a workspace's own
override included. At the time of writing that is **60 calls a minute** on Free and on Growth. A plan change applies without reconnecting,
after a short delay.

## How calls are counted

- The window runs for one minute from the first call counted in it.
- Every tool call counts, including one refused for a missing permission or naming a tool that does not exist.
- Listing the tools does not count, nor does a call the limit itself refuses.

## When you are rate-limited

Calls are refused until the window ends, then the allowance starts again. Since the ceiling is each connection's own, a connection with a
higher one may still make calls in the same window. If your assistant keeps hitting the limit, ask it to work in smaller steps, or to wait
before retrying.
