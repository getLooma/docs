---
title: See how support is going with Insights
description: The Insights page shows conversation volume, top issues, the reasons customers write, customer mood and response times for a period you choose.
---

**Insights** in the sidebar shows what customers write to you about, how that is changing, and how
the team is doing. Every member can open it. All its numbers cover the conversations
created in the period you choose, and most of them link to the list behind the number.

## Choose the period and the filters

The controls are at the top of the page.

| Control          | What it does                                                                                 |
| ---------------- | -------------------------------------------------------------------------------------------- |
| **Period**       | **Last 7 days**, **Last 30 days** (the default), **Last 90 days** or **Custom**              |
| **From**, **To** | With **Custom**, the first and the last day of the period. A period covers at most 366 days. |
| **Channel**      | **Any channel**, or one channel, to count only its conversations                             |
| **Integration**  | **Any integration**, or one integration, to count only its conversations                     |

Days are UTC days. The period and the filters are kept in the page's address, so a reload keeps
them and you can share the link with a teammate.

If the period has no conversation, the page says "No conversations in this period." Widen the
period, or connect a channel.

## The summary tiles

Summary tiles sum up the period. Click a tile to open the inbox with the matching filter.

| Tile                              | What it counts                                                                                             | Opens                                           |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **Conversations**                 | The conversations created in the period                                                                    | The inbox, any status                           |
| **Median first response**         | The median time from a conversation's creation to the first reply by a member. Internal notes don't count. | The inbox, any status                           |
| **Median resolution**             | The median time from creation to resolution, over the resolved conversations                               | The inbox, resolved conversations               |
| **Open backlog**                  | The period's conversations that are open or pending now                                                    | The inbox, open conversations                   |
| **High churn-risk conversations** | The conversations whose latest conversation analysis gives a churn risk of 70% or more                     | Nothing: the inbox has no filter for churn risk |

A conversation that your team started doesn't enter the median first response. A median reads
"n/a" when no conversation qualifies.

## The sections

Under the tiles, each section breaks the period down one way.

- **Conversations per day:** a chart of the conversations created on each day.
- **Top issues:** up to ten issues, ordered by how many of the period's conversations they hold.
  Each row has the issue, its **Conversations** count and a daily **Trend**. Click the issue to
  open it, or the count to see its conversations in the inbox. **New in this period** lists the
  issues first seen in the period, and **Regressed** the regressed issues that got a
  conversation in it.

<!-- vale Looma.Terms = NO -->
<!-- The section's label in the app. -->

- **Contact reasons:** the conversations by **Intent**, the ten most frequent entries under
  **Top topics**, and the **Requested remedies**.

<!-- vale Looma.Terms = YES -->

- **Customer mood:** the conversations by **Sentiment**, the **Average frustration**, and the
  number of high churn-risk conversations.
- **Team performance:** the two medians again, and **Backlog by status**, where each status
  opens the inbox filtered to it.

The reasons and the mood come from each conversation's latest conversation analysis. When a
member corrected a value of the analysis, Insights counts the corrected value. The reasons section
says how many conversations of the period were analysed.

## How scores are coloured

Insights colours each score by how good it is and puts a symbol beside it, so the colour is never
the only signal. Green with a smiling face reads **Good**, amber with a minus sign **Middling** and red
with an unhappy face **Bad**. A score without a value has no colour and no symbol.

| Measure                                        | Good        | Middling   | Bad       |
| ---------------------------------------------- | ----------- | ---------- | --------- |
| Percentage, such as the CSAT number            | 80% or more | 60% to 79% | below 60% |
| **Average frustration**, where lower is better | 20% or less | 21% to 40% | above 40% |
| Average out of 5, on the Quality page          | 4.0 or more | 3.0 to 3.9 | below 3.0 |
| **Sentiment** rows                             | Positive    | Neutral    | Negative  |

A score is judged as it is shown, so a CSAT that reads 80% is **Good**. The same colours and
symbols mark scores on the Quality page, where **Lowest-scoring conversations** and **By issue**
list the score first.

## Related

- [Download the Insights numbers as a CSV file](../insights-csv/).
- [Filter the inbox](../../inbox/filter-the-inbox/), which the tiles and counts link to.
