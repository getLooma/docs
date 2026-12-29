---
title: See how support is going with Insights
description: The Insights page shows conversation volume, top issues, the reasons customers write, customer mood and response times for a period you choose.
sidebar:
  order: 1
---

**Insights** in the sidebar shows what customers write to you about, how that is changing, and how
the team is doing. Every member can open it. All its numbers cover the conversations
created in the period you choose, and most of them link to the list behind the number.

## Choose the period and the filters

**Period** and **Download CSV** are at the top of the page. **Channel** and **Integration** are behind
the **Filters** button, which shows how many you use. Each filter in use shows as a chip with a
remove button, and **Clear all** removes them.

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
  The table has the columns **Issue**, **Kind**, **Status**, **Conversations** and **Trend**.
  Click the issue to open it, or the count to see its conversations in the inbox. A long title is
  cut short; hover over it or move focus to it to read it in full. On a narrow screen the table
  scrolls sideways. Below it, **New in this period** lists the issues first seen in the period,
  and **Regressed** the regressed issues that got a conversation in it.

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

## Hide, merge or rename the reasons

Admins can hide, merge or rename the entries of **Intent**, **Top topics** and **Requested remedies**, so the section shows what you care about. The change shows on Insights for every member, in past periods too. Conversations stay as they are and still count in your totals.

1. Click the sliders button next to the breakdown's heading, then choose the **Manage** item, such as **Manage topics**.
2. Under **In this period**, tick the entries you want to change. The list holds the entries the breakdown shows, so at most the ten most frequent.
3. Choose what to do:
   - To hide them, click **Hide chosen topics**.
   - To rename one topic, type the new name in **Name to show** and click **Rename**.
   - To merge several topics, tick them, type one name in **Name to show** and click **Merge**. A conversation that has several of the merged topics counts once.

Hidden entries leave the breakdown, and the next most frequent entries move up. Only topics can be merged or renamed. Intents and remedies can only be hidden. Looma refuses a change that would chain rules, such as a name that is itself hidden or shown under another name, and says why.

Under **In effect**, each rule shows as hidden or "shown as" its new name. Click **Undo** to restore the entry. Every number goes back to what it was. The breakdown shows a line such as "2 hidden, 1 merged". Members who are not admins can open it to read the rules, but not change them. The CSV download follows the page.

## Satisfaction, quality and experience cards

When NPS surveys are on, Insights also shows an NPS section. See [Ask customers for an NPS score](../nps-surveys/).

Further down, cards show how customers rate the help they got and how the conversations score.

- **CSAT by who answered:** two tiles, **Team** and **AI**. Each shows the share of customers who
  rated 4 or 5 and the number of ratings, such as "2 ratings". A tile with no rating reads "No
  ratings yet".
- **Auto QA:** the average review scores, once the period has at least 5 reviewed conversations.
  Before that, the card says how many more reviewed conversations it needs, for example "3 more
  reviewed conversations needed", and shows progress such as "2 of 5 reviews". Scores appear as
  conversations are resolved.
- **Customer experience:** the experience scores of resolved conversations. Until one is scored, the
  card says "No experience score yet".

A card that is still waiting for data, and the Auto QA and **Help center** cards, end in a button
to the page behind them: **Open Quality**, **Open resolved conversations** or **Open
Self-service**.

## Read the conversations-per-day chart

The chart labels evenly spaced dates, counted back from the last day of the period, and draws a
zero line and whole-number gridlines. A day with no conversation shows a faint mark. Hover over a
bar, or focus it, to see its date and count. With a keyboard, press <kbd>Tab</kbd> to enter the
chart, then <kbd>←</kbd> and <kbd>→</kbd> to move between bars, and <kbd>Home</kbd> and
<kbd>End</kbd> to jump to the first and last. The chart on an issue's page works the same way.

Values such as sentiment and intent kind appear in sentence case, with short forms like AI, CSAT
and SLA kept in capitals.

## Read the trend of a top issue

The **Trend (conversations per day)** column says in words where an issue is heading. It compares
the later half of the period's days with the earlier half.

| Trend              | Meaning                                                       |
| ------------------ | ------------------------------------------------------------- |
| **Growing, up N**  | The later half has N more conversations than the earlier half |
| **Fading, down N** | The later half has N fewer conversations                      |
| **No change**      | Both halves have the same number                              |
| **New**            | The issue was first seen in this period                       |

Each trend has an icon and a word as well as a colour. Hover over it to see the two sums. Beside
it, a small chart shows the conversations for each day; hover over a bar for its date and count.
The chart appears only when at least three days of the period have a conversation. A line under
the table says what is compared.

## Resize the table columns

Drag the edge of a column heading to change its width. With the keyboard, move focus to the
column's resize handle, then press <kbd>←</kbd> or <kbd>→</kbd> to resize it, <kbd>Home</kbd> for
the narrowest width, or <kbd>Enter</kbd> for the default width. Double-click a handle for the
default width too.

Your browser remembers the widths for your organization, so they don't follow you to another
browser. Choose **Reset to defaults** to clear them. The issues list resizes the same way.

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

## Change how a breakdown is shown

Six breakdowns have a view options button, with a sliders icon, next to their heading: **Intent**, **Top topics**,
**Requested remedies**, **Sentiment**, **Backlog by status** and **Suggested replies**. It lets
you choose how that breakdown looks.

1. Click the sliders button next to the breakdown's heading. Screen readers name it "View options
   for" and the breakdown.
2. Under **Chart**, choose **Bars** (the default) or **Donut**.
3. Under **Values**, choose **Count** (the default), **Percent** or **Ratio**.

**Percent** is each row's share of the breakdown's total. **Ratio** reads like "7 of 10": the row's
count out of the total. For **Top topics**, the total is the number of topic mentions. Every chart
also lists each label with its value, and the labels that link to the inbox keep their links.

An admin's choice is saved for the organization, so every member sees it, including after a
reload. When a member who is not an admin chooses a view, it applies only for that visit, and
the menu says so.

## Related

- [Download the Insights numbers as a CSV file](../insights-csv/).
- [Filter the inbox](../../inbox/filter-the-inbox/), which the tiles and counts link to.
