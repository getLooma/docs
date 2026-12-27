---
title: Tell customers a resolved issue is fixed
description: Send one follow-up message to the customers who reported a resolved issue, review the recipients first, and see how many were reached.
sidebar:
  order: 6
---

Once an issue is **Resolved**, any member can tell the customers who reported it that it is fixed. Each customer gets the message in their own conversation, and each customer gets it once per issue.

## Send a follow-up

1. Open the resolved issue in **Issues**.
2. In the **Customer follow-up** card, click **Follow up with affected customers**.
3. Edit the **Message**. It starts with a short template. To add a macro, choose one in **Insert a macro (optional)**.
4. Under the recipients, clear the box next to any customer who shouldn't get it.
5. Click **Send to N customers**.

The message can be up to 5,000 characters, and it can't contain a macro placeholder that is still unfilled.

## Who receives it

Looma offers one recipient for each customer of the issue's conversations, on that customer's most recent conversation. It leaves out:

- customers whose data was redacted;
- customers who were already sent a follow-up for this issue.

The message is sent as your reply in the conversation, so the channel's usual rules apply. Chat visitors get it in the chat thread, never by email. Sending doesn't change the conversation's status, assignee or snooze.

## Customers who will be skipped

If a conversation can't take a reply, for example because it is read only, a messaging channel's reply window has closed, or the customer opted out of SMS, it is listed under **Will be skipped** with the reason. Looma sends nothing to it, and the other customers still get the message. A skipped customer stays on the list for the next follow-up.

## See the result

The **Customer follow-up** card shows how many customers were followed up, how many are still sending, how many were not delivered, and how many were skipped. For a failed message, see [Check reply delivery](../../inbox/check-reply-delivery/).

If a resolved issue regresses and you resolve it again, the follow-up is offered to every customer who hasn't been sent one for this issue yet. That includes customers who were skipped, or whose box you cleared, the last time.

## Related

- [Set an issue's status](../issue-status-and-trend/)
- [Macros](../../inbox/macros/)
