---
title: Security and permissions
description: What a connected assistant can reach in Partner+, how it is recorded, and how to stay in control.
---

## It acts as you, never beyond you

A connection belongs to the person who approved it and acts as them. It is offered only the tools whose permissions they granted, for the
side they connected as, and every call is checked against their current membership, role and plan, as the app checks it. An assistant can
never do something its person could not, and losing a membership ends what a connection can do there.

A client may ask for fewer permissions than the connection holds; the token it is given then carries only those. Asking only for permissions
the connection was not given fails.

## Calls are recorded

Every tool call is recorded before it runs, and a call whose record cannot be written does not run. Refusals for a missing permission or an
unknown tool are recorded too, on a best-effort basis.

## Account controls

- Each person sees and ends their own connections under **Account › External AI agents**.
- Partner+ accepts only clients whose sign-in returns to `https://claude.ai`, `https://chatgpt.com`, `https://grok.com` or
  `https://www.cursor.com`.
- Only workspaces whose plan includes third-party agent access can be connected.

## Protect against prompt injection

An assistant reads what tools return: deal notes, customer names, quote text. Anyone who can write into Partner+, partners included, can
put text there that tries to instruct the assistant. Treat tool output as data, review what your assistant proposes before it writes, and
use your assistant's confirmation setting for actions that change records. Be careful when one assistant is connected to several services
at once: content from one can be sent to another.

## Authentication

The server uses OAuth 2.1 with PKCE (S256), and refresh tokens. Clients discover it from
`https://app.partnerplus.ai/.well-known/oauth-protected-resource/mcp` and
`https://app.partnerplus.ai/.well-known/oauth-authorization-server`. A client registers itself (dynamic client registration) or identifies
itself by a Client ID Metadata Document.

## Your data

Partner+ is operated by OpenCanvas Pte. Ltd. How personal data is handled is set out in the
[privacy policy](https://partnerplus.ai/privacy), and use of the service in the [terms](https://partnerplus.ai/terms). What your assistant
does with the data it reads is governed by your assistant's provider.
