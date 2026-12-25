---
title: Build flows for the chat widget
description: Admins build flows under Self-service → Flows, where buttons lead a chat visitor step by step to an FAQ answer or to a person on your team.
sidebar:
  order: 3
---

A flow asks a chat visitor a question with buttons and leads them to an FAQ answer or to a
person. Admins build flows under **Self-service → Flows**: you add steps, save a draft, preview
it, then publish. The chat widget offers a flow once it is published and enabled.

## Before you start

- You need the admin role. Other members don't see **Self-service** in the sidebar.
- A flow shows answers from your [FAQ entries](../faq-entries/), so write those first.
- An organization has at most 20 flows. A flow has at most 50 steps.

## How a flow is built

A flow is a list of steps. Each step has one of three types:

| Step type                | What the visitor sees                                               | Limits                                                          |
| ------------------------ | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| **Message with choices** | Your message, then one button per choice                            | Message up to 1,000 characters; 1 to 6 choices of 60 characters |
| **FAQ answer**           | The question, answer and links of one FAQ entry                     | The entry must be enabled                                       |
| **Hand off to a person** | An optional prompt, such as what to include, then the message field | Prompt up to 500 characters                                     |

Each choice of a message step goes to another step. Every path through the flow ends on an FAQ
answer or on a hand-off to a person.

## Create a flow

1. Click **Self-service** in the sidebar, then **Flows**.
2. Enter a **New flow name** of up to 60 characters, such as "Order help". The name is the flow's
   button in the widget.
3. Click **Create flow**. The flow's editor opens.

## Add the steps

1. Click **Add step: message with choices**. The first step you add becomes the flow's first
   step. To start somewhere else, choose another step under **First step**.
2. Write the step's message, for example "What do you need help with?"
3. For each choice, enter its label, then choose where it goes under **Choice 1 goes to**: a step
   that exists, or a new step of one of the three types. Click **Add choice** for another button.
4. On an **FAQ answer** step, choose the FAQ entry to show.
5. On a **Hand off to a person** step, optionally write a prompt. The visitor sees it before they
   write to your team.
6. Click **Save draft**. Looma confirms with "Draft saved."

To remove a step, click the bin icon on its card. Choices that led to it then lead nowhere, and
you choose a new step for them before you publish.

Visitors never see a draft. You can save an unfinished flow and come back to it.

## Preview a flow

Click **Preview** to step through the draft as a visitor would, unsaved changes included. Click
the choices to follow a path, and **Start over** to go back to the first step. Nothing in a
preview is counted.

## Publish a flow

Click **Publish**. Looma saves the draft, checks it, and confirms with "Published version 1."
Each time you publish, the version number goes up by one.

If the flow isn't ready, Looma says "This flow cannot be published yet", lists what to fix, and
marks each step that has a problem. A flow can be published when:

- it has a first step;
- every message step has a message and at least one choice;
- every choice has a label and goes to a step of the flow;
- every FAQ answer step shows an enabled FAQ entry;
- every step can be reached from the first step;
- no choice leads back to an earlier step, because a flow can't loop.

The **Flows** list and the editor show each flow's status:

| Status                  | What it means                                                           |
| ----------------------- | ----------------------------------------------------------------------- |
| **Draft only**          | Never published. The widget doesn't offer it.                           |
| **Published v2**        | Visitors get version 2, and the draft has no changes since.             |
| **Unpublished changes** | Visitors get the published version. Publish again to give them the new. |

## Turn a flow on or off

Under **Settings** in the editor, tick or untick **Enabled** and click **Save settings**. You
rename the flow there too. A new flow is enabled, and the widget offers it once it is published.

The widget offers enabled, published flows in the order of the **Flows** list. Click the up or
down arrow next to a flow to move it one place.

## When an FAQ answer changes

Publishing copies each FAQ answer into the flow. If you edit the FAQ entry later, the editor
says "An answer in this flow changed since it was published." Visitors still get the answer as
it was. Publish the flow again to give them the new one.

## Delete a flow

In the **Flows** list, click the bin icon next to the flow, then **Delete flow**. It disappears
from the chat widget and from the list. Conversations that came through it still show the steps
the visitor took.

## See the flow a visitor came through

When a visitor writes to your team after a flow handed them off, the conversation page shows a
**Came through a flow** card. Every member sees it. The card names the flow and its version, then
lists each step the visitor saw and the choice they took.

## Related

- [Self-service in the chat widget](../chat-widget-self-service/): what visitors see, and the
  counts for each flow.
- [Write FAQ entries for the chat widget](../faq-entries/).
