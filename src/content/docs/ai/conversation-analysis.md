---
title: What a conversation analysis shows
description: Looma reads each customer message and shows a summary, what the customer wants, sentiment, urgency, frustration and churn risk on the conversation page.
---

Looma reads a conversation when a customer writes and shows the result in the **Analysis** panel
of the conversation page: a summary, what the customer wants, their sentiment, and scores for
urgency, frustration and churn risk. It helps you see what a conversation needs before you read
every message.

## When an analysis appears

Looma analyses a conversation after a customer message arrives, on integrations with AI turned
on. Until then the panel says "No analysis yet." When the customer writes again, Looma analyses
the conversation again, and the panel shows the latest analysis.

If AI is off for the conversation, the panel says so, for example "AI is off for this
organization." See [Turn AI on or off](../turn-ai-on-or-off/).

## The fields

| Field                    | What it tells you                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Kind                     | Whether the customer has a **question**, a **problem** or a **request**                                                   |
| Requested remedy         | What the customer asks for, when they ask for something: **Wants a refund**, **Wants a return**, and so on                |
| **Escalate**             | Shown when the analysis recommends handing the conversation to a senior agent or a manager                                |
| Summary                  | A few sentences on what the conversation is about                                                                         |
| **Customer wants**       | The customer's goal in one line                                                                                           |
| Topics                   | Up to five short labels, such as the subject of the request                                                               |
| **Suggested next steps** | Actions your team can take next                                                                                           |
| **Sentiment**            | **positive**, **neutral** or **negative**, with a score from 0 (very negative) to 1 (very positive)                       |
| **Language**             | The language the customer writes in, as a two-letter code such as `en` or `fr`                                            |
| **Urgency**              | How soon the customer needs an answer or action, judged from the situation, not only the customer's tone                  |
| **Frustration**          | How frustrated the customer is with your organization or the support they received                                        |
| **Churn risk**           | How likely the customer is to stop being a customer because of this conversation: stop buying, cancel, or switch provider |
| **Confidence**           | How sure the analysis is of itself; it is lower for short, unclear or partly hidden conversations                         |

Urgency, frustration, churn risk and confidence are shown as a percentage with a bar. For the
first three, a higher value is more serious, and the bar turns from the accent colour to amber,
then red.

The requested remedy is one of **Wants a refund**, **Wants a return**, **Wants a replacement**,
**Wants credit** or **Wants to cancel**. Nothing is shown when the customer asks for none.

When the analysis marks the conversation as a safety concern, the page also shows a notice above
it. See [Safety concerns](../safety-concerns/).

## How your industry shapes the analysis

The analysis takes your organization's industry into account. It tells the analysis what the
support need usually is in your field, and what raises urgency and churn there. For example, a
missed delivery date raises urgency for an online store, and blocked work raises it for a software
service.

Admins set the industry in **Settings → Industry**. The choices are E-commerce, SaaS, Marketplace,
Gaming, Services, Health and wellbeing, and Other. With Other, the analysis assumes nothing and
reads each conversation on its own.

- **Health and wellbeing:** how the customer feels, symptoms and gaps in medication count fully in
  the sentiment and urgency scores, and a safety concern puts urgency at the top of the scale.
- **Any other industry:** a safety concern changes no score. The safety concern flag carries it
  instead.

Changing the industry doesn't analyse past conversations again. Each conversation's next analysis
uses the new industry.

## Related

- [Correct a conversation analysis](../correct-an-analysis/) when a field is wrong.
- [Filter the inbox](../../inbox/filter-the-inbox/) by customer risk or safety concerns.
- [Use a suggested reply](../suggested-replies/), written after each new analysis.
