---
title: Email a chat transcript
description: Send a chat widget conversation by email from the conversation page, and learn how visitors ask for their own copy.
sidebar:
  order: 10
---

A chat widget conversation can be emailed as a transcript. You can send one from the conversation page, and visitors can ask for their own from the chat. The email holds only what the visitor could see.

## Before you start

- The conversation is on the **Chat widget** channel and shows at least one message the visitor could see.
- The conversation isn't read-only or redacted. The button doesn't appear otherwise.

## Send a transcript

1. Open the conversation and click **Email transcript** at the top of the page.
2. Check the **Email address**. Looma fills in the customer's address when it knows one.
3. Click **Send transcript**.

A message tells you the transcript is on its way. Looma adds an internal line to the conversation saying who sent it. You can send it to a different address by replacing the one in the field.

:::note
If the address says "Not verified: the visitor typed it in the chat", Looma hasn't confirmed it belongs to the visitor. Check the address before you send, because the transcript contains the visitor's words.
:::

## When a visitor asks for one

Visitors don't need to ask you. Once the chat has a message, an envelope button, **Email this chat**, appears at the top.

1. The visitor clicks the envelope.
2. They type their email address and click **Send code**.
3. They enter the 6-digit code from the email and click **Confirm**. The code works for 10 minutes.

The code stops anyone from using your chat to email other people. A customer who is [signed in to your site](../identify-signed-in-customers/) with a verified email skips it: one click sends the transcript to that address.

Looma adds an internal line to the conversation when the transcript goes out.

## What the transcript contains

- The last 500 messages the visitor could see, with times in the visitor's own time zone.
- The names of attached files, not the files.
- No internal notes and no drafts.

A note at the top of the email names the time zone by city and offset, for example "Times are in Toronto time (UTC−5)." When the chat doesn't know the visitor's time zone, the times are in UTC and the note says so. Looma stops keeping the time zone if you redact the conversation.

The email comes from your team's verified support address when you have one. Otherwise it comes from Looma, shown as your organization's name "via Looma".

## Limits

- Your team can send up to 10 transcripts per conversation per hour.
- Visitors can ask up to 3 times per conversation per hour, and up to 100 times a day across your organization.

Looma keeps the address only until the email goes out, an hour at most.

## Related

- [Chat widget conversations](../chat-widget-conversations/)
- [Files in chat](../files-in-chat/)
