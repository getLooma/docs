---
title: Guide the AI and test its answers
description: Admins give the AI guidance, choose topics it always hands to your team, and test its answers in Settings → AI settings before customers see them.
---

Admins shape how Looma's AI answers in **Settings → AI settings**. You write guidance, choose
topics the AI always hands to your team, and check the result in the sandbox and the test chat.
Nothing in the sandbox or test chat reaches a customer.

## Before you start

- You need the admin role. Other members don't see these sections.
- AI must be on. See [Turn AI on or off](../turn-ai-on-or-off/).

## Write guidance

Guidance is plain-language advice for the AI: tone, policies, or what to ask before answering.
It applies to AI answers and suggested replies. Guidance never overrides Looma's own rules for
handing a conversation to your team.

1. Go to **Settings → AI settings**.
2. In **Guidance**, type your guidance. You can use up to 2,000 characters; the form shows how
   many you have used.
3. Click **Save guidance**.

Each save creates a new version. **Guidance history** lists each version with who saved it and
when.

## Choose topics the AI always hands off

These topics apply when the AI answers customers itself: when AI answers are on for your chat
widget, or for the suggested replies it writes on your email inbox.

Under **Always hand off**, select the topics your team should always handle:

| Group          | Topics                                                 |
| -------------- | ------------------------------------------------------ |
| Remedies       | Refunds, Returns, Replacements, Credits, Cancellations |
| Safety         | Safety concerns                                        |
| Kinds of issue | Questions, Problems, Requests                          |

When a conversation's analysis matches a selected topic, the AI doesn't answer and hands the
conversation to your team. Analysis includes any [corrections](../correct-an-analysis/) your team
made. Click **Save guidance** to apply your choice.

Looma may wait for the analysis of a customer's latest message before it answers, so a reply can
take a little longer while you have topics selected.

### Set the hand-off message

In **Hand-off message**, write what a chat visitor sees when the AI hands off. It applies when AI
answers are on for your chat widget. You can use up to 500 characters. If you leave it empty,
Looma shows a default message, "Thanks for your message. A person from the team will reply here."

## Replay recent conversations in the sandbox

The sandbox shows what the AI would answer with your current guidance, so you can check a change
before customers see it.

1. In **Sandbox**, click **Replay the last 50 conversations**.
2. Wait while Looma replays them. The status shows "Replaying 50 conversations…".
3. Read the table. For each conversation it shows what the AI would do next to what your team
   sent. The AI either answers, hands off with a reason (such as "excluded topic"), or is skipped.

If the results were made with an older version, Looma tells you which version they used. Replay
again to see the current guidance. Results are kept for 7 days.

## Ask questions in the test chat

1. In **Test chat**, type a question as a customer would in **Ask as a customer**.
2. Click **Ask**. The answer appears in the chat, or a note says why the AI hands off.
3. Keep asking. Later questions use the earlier ones as context.

No conversation is created and nothing is sent to anyone.

## Limits

The sandbox and test chat share a limit of 250 conversations a day. Each replayed conversation
counts one, and so does each question in the test chat. If you reach the limit, try again the
next day.

## Related

- [Turn AI on or off](../turn-ai-on-or-off/)
- [Use a suggested reply](../suggested-replies/)
- [Correct a conversation analysis](../correct-an-analysis/)
