---
title: Check whether a reply was delivered
description: See whether each reply is sending, sent or not delivered on the conversation page, and resend a reply that the channel refused.
sidebar:
  order: 9
---

Each reply you send shows its delivery state in the line above the message. A reply reads
**Sending…** until the channel takes it, then **Sent**. If it can't go out, the reply says why in
plain words, and you can often send it again with **Resend**.

## Delivery states

| State               | What it means                                                            |
| ------------------- | ------------------------------------------------------------------------ |
| **Sending…**        | Looma is delivering the reply. It has a dashed outline and a pale fill.  |
| **Waiting to send** | The reply is still not out two minutes after it first showed as sending. |
| **Sent**            | The channel accepted the reply.                                          |
| **Delivered**       | The channel confirmed that the customer's side received it.              |
| **Not sent**        | The channel refused the reply. You can send it again.                    |
| **Not delivered**   | The reply failed and Looma can't tell whether it went out.               |
| **Bounced**         | The customer's mail server rejected the reply.                           |
| **Marked as spam**  | The customer's mail provider marked the reply as spam.                   |

A reply that failed has a red outline and the reason after the state, such as "Not sent: the
email provider refused it". Customer messages and internal notes show no delivery state.

## Resend a reply

**Resend** appears only on a reply marked **Not sent**, where the first attempt was refused. Looma
shows it only then, so the customer can't receive the same reply twice.

1. Open the conversation and find the reply marked **Not sent**.
2. Click **Resend**. Anyone in your organization can resend a reply.
3. Wait for the reply to read **Sending…**, then **Sent**. The page updates without a reload, and
   no second copy of the reply appears.

There is no **Resend** button on a reply that bounced, or on one where Looma can't be sure it
didn't go out, such as after a timeout. If you see "it may have been sent", check with the customer
before you write the reply again.

## Replies Looma can't send

A reply on a channel Looma can't reply on reads **Not sent: Looma cannot reply on this channel**,
and it has a **Resend** button. Sending it again fails the same way, so reply to the customer from
the channel itself.
