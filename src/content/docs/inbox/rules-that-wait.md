---
title: Run a rule after a wait
description: Admins set a rule to run after hours or days of silence, and it can send a macro to a customer who stopped answering.
sidebar:
  order: 21
---

A rule that waits runs once a conversation has been silent for the time you set, in hours or days. Use it to remind a customer who stopped answering, to flag a conversation your team hasn't answered, or to close one that stayed resolved. Only admins can create rules.

## Before you start

- You need the admin role.
- To send a reminder, create the [macro](../manage-macros/) first.
- To count business hours only, set your hours in **Settings → SLA and business hours**. Until you do, every hour counts.

## Create a rule that waits

1. Open the rules page in your organization's settings and create a rule, or open an existing one.
2. In **Trigger**, choose one from the **After some time** group:
   - **The customer hasn't answered**: counted from your last reply.
   - **Your team hasn't answered**: counted from the customer's first message without an answer.
   - **A conversation has stayed resolved**: counted from when it was resolved.
3. Enter **How long** and choose hours or days. You can wait from 1 to 720 hours, or from 1 to 365 days.
4. Select **Count business hours only** if the wait should skip the time your team is closed.
5. Add conditions, if you want the rule to apply to some conversations only. With no condition, every conversation counts.
6. Add the actions, then select **Enabled** and save.

Rules that wait have no **Stop later rules when this one fires** option, because they run on their own.

## Test the rule

The test shows how many of the last conversations have already waited this long. The rule leaves these alone. It acts only on conversations that reach the wait after you save it, turn it on, or change its wait. A wait that passes more than a day late doesn't fire.

## Send a macro to a customer who stopped answering

**Send a macro** is available on **The customer hasn't answered** only. Choose **Macro to send** to pick the macro. Looma shows the text the customer receives.

- The message appears in the conversation as sent by the rule, labelled with the rule's name, not by a team member. The macro's own actions don't run.
- Each customer gets it once, until they write again.
- It isn't an answer. The silence keeps counting, so a second rule that waits longer still runs. The AI keeps the chat, and no SLA target is met.

### When Looma doesn't send it

The rule's other actions still apply. The rule's activity says why nothing was sent:

| Reason                                      | What it means                                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| More than 24 hours since the customer wrote | The channel, such as WhatsApp, allows no message after that.                  |
| The customer replied STOP                   | The customer opted out.                                                       |
| A detail is missing                         | The macro uses a value, such as the customer's name, that Looma doesn't have. |
| Already reminded                            | The rule wrote to the customer, who hasn't answered since.                    |
| The conversation can't be replied to        | Looma can't send a reply in it.                                               |
| The macro was deleted                       | Choose another macro in the rule.                                             |

## Conversations a rule leaves alone

Rules that wait skip spam, merged and erased conversations, imported history, and conversations with a [scheduled reply](../send-a-reply-later/).
