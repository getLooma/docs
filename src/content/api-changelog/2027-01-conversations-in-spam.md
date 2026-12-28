---
version: '2027-01'
date: 2026-12-28
type: new
title: Conversations in Spam
---

`Conversation` has `isSpam`. Lists leave out conversations in Spam unless you pass
`filter: { isSpam: true }`. While a conversation is in Spam, its `aiOffReason` is `SPAM`.
