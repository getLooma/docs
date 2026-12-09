---
title: See how your team and the AI are doing in Insights
description: Open Insights in the sidebar to see what customers contact you about, how your team and the AI perform over a period, and download the numbers as a CSV.
---

**Insights** shows, for the conversations created in a period you choose, what customers contact
your team about, how that changes, and how your team and the AI are doing. Open it from
**Insights** in the sidebar. Most numbers link to the matching list in the inbox or to an issue.

## Choose the period and filters

- Pick the last 7, 30 or 90 days, or enter custom dates. Dates are in UTC, and a period can be
  at most 366 days. The default is the last 30 days.
- Narrow the page to one channel, or to one integration.

If no conversation was created in the period, the page says so and links to your integrations.

## The tiles

| Tile                              | What it shows                                                                    |
| --------------------------------- | -------------------------------------------------------------------------------- |
| **Conversations**                 | Conversations created in the period                                              |
| **Median first response**         | Typical time to the first reply from a member or the AI, internal notes left out |
| **Median resolution**             | Typical time from creation to resolution, for resolved conversations             |
| **Open backlog**                  | Conversations from the period that are still open or pending                     |
| **High churn-risk conversations** | Conversations whose churn risk is 70% or more                                    |
| **Answered by AI**                | The share of chat conversations the AI handled without a hand-off                |

A median reads empty when no conversation in the period qualifies. The satisfaction and quality
tiles appear on the page too. The quality tile shows scores only for conversations you may see,
and stays empty until there are at least 5 reviews.

## The sections

- **Conversations per day** for the period.
- **Top issues**: the ten issues with the most conversations in the period, each with a small
  trend chart, plus issues that are new in the period and issues that regressed.
- **Contact reasons**: how conversations split by intent, remedy and topic, as corrected by your
  team. See [Correct a conversation analysis](../../ai/correct-an-analysis/).
- **Customer mood**: sentiment and average frustration.
- **Backlog** by status.
- **AI performance**: hand-off reasons, and the outcome and rating of suggested replies.

## Download the numbers as a CSV

1. Choose the period and filters you want.
2. Wait for the page to load, then click **Download CSV**.

Your browser saves a file named like `looma-insights-acme-2026-11-01-2026-11-30.csv`. It has three
columns, `section`, `item` and `value`, and one row for each number the page shows for your
choices. Durations are in seconds, and a cell is empty where the page shows no value. Excel and
Google Sheets open the file directly.
