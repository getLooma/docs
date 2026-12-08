---
title: Correct a conversation analysis
description: Any member can correct a field of a conversation analysis from the conversation page; the inbox and filters then use the corrected value.
---

Any member can correct a conversation analysis when a field is wrong. Click **Edit** in the
**Analysis** panel, change the fields and click **Save corrections**. The page, the inbox and its
filters then use your value, and the analysis's own reading stays visible beside it.

## Correct a field

1. Open the conversation.
2. In the **Analysis** panel, click **Edit**.
3. Change one or more fields. Only the fields you change are saved.
4. Click **Save corrections**.

Each corrected field shows "Corrected by" with the member's name and when, and the analysis's own
reading after **Analyzer:**. If Looma refuses a value, the form stays open and shows why next to
the field.

## The fields you can correct

| Field                | Values                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------- |
| **Sentiment**        | positive, neutral or negative                                                                |
| **Intent kind**      | question, problem or request                                                                 |
| **Requested remedy** | none, refund, return, replacement, credit or cancellation                                    |
| **Safety concern**   | **None**, **Self-harm risk**, **Threat to someone's safety** or **Danger to someone's life** |
| **Escalation**       | Check or clear **Recommend escalation**                                                      |
| **Summary**          | Text, up to 1,000 characters                                                                 |
| **Customer wants**   | Text, up to 200 characters                                                                   |
| **Topics**           | Up to five topics; type one and click **Add topic**, or remove one with its **×**            |
| **Language**         | A two-letter language code, such as `en` or `fr`                                             |
| **Urgency**          | A number from 0 to 1                                                                         |
| **Frustration**      | A number from 0 to 1                                                                         |
| **Churn risk**       | A number from 0 to 1                                                                         |

The scores are entered from 0 to 1 and shown as percentages: 0.75 shows as 75%. When you correct
the sentiment, its score is no longer shown.

## Undo a correction

Click **Undo correction** next to a corrected field. The field shows the analysis's own reading
again.

## How long a correction lasts

Looma analyses a conversation again each time the customer writes. Whether your correction carries
over depends on the field.

- **For the whole conversation:** **Intent kind**, **Requested remedy**, **Customer wants**,
  **Topics** and **Language**. Your correction also applies to later analyses of the conversation.
- **For one customer message:** **Summary**, **Sentiment**, **Urgency**, **Frustration**,
  **Churn risk**, **Escalation** and **Safety concern**. These describe how the conversation is
  going, so the analysis of the customer's next message shows its own reading until someone
  corrects it there.

A correction is kept until someone changes or undoes it. The most recent correction of a field
wins.

## Related

- [What a conversation analysis shows](../conversation-analysis/)
- [Safety concerns](../safety-concerns/), including how to correct one
