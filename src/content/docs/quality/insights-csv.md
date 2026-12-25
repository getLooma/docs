---
title: Download the Insights numbers as a CSV file
description: Any member downloads the numbers the Insights page shows, for the chosen period and filters, as a CSV file with one row per number.
sidebar:
  order: 7
---

Click **Download CSV** on the **Insights** page to save the numbers the page shows as a CSV
file, for your own reporting. The file covers the period, channel and integration you chose, and
holds one row per number. Every member can download it.

## Download the file

1. Open **Insights** in the sidebar.
2. Choose the [period and the filters](../insights/#choose-the-period-and-the-filters).
3. Click **Download CSV**. The button is available once the page has loaded its numbers.

The file is named after your organization and the first and last day of the period (UTC), for
example:

```text
looma-insights-acme-store-2026-11-01-2026-11-30.csv
```

## What the file holds

The file is UTF-8 text, comma separated, with three columns: `section`, `item` and `value`.

```text
section,item,value
period,from,2026-11-01
period,to,2026-11-30
summary,conversations,128
summary,median_first_response_seconds,540
volume,2026-11-01,6
backlog,OPEN,14
top_issue,Discount code rejected at checkout,9
```

| `section`         | Rows                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------ |
| `period`          | The first and last day, and the channel and integration filters (empty when not set) |
| `summary`         | The tiles' numbers, the number of analysed conversations and the average frustration |
| `volume`          | The conversations created on each UTC day of the period                              |
| `backlog`         | The conversations in each status                                                     |
| `mood`            | The conversations by sentiment                                                       |
| `intent`          | The conversations by intent                                                          |
| `remedy`          | The conversations by requested remedy                                                |
| `topic`           | The entries of **Top topics**, with their counts                                     |
| `ai`              | The suggested replies by outcome and by rating                                       |
| `top_issue`       | The top issues by title, with their conversations in the period                      |
| `new_issue`       | The new issues by title, with their total number of conversations                    |
| `regressed_issue` | The regressed issues by title, with their total number of conversations              |

The list isn't complete: the file can hold sections that this page doesn't describe.

How values are written:

- A duration is in seconds. A median with no data is an empty cell.
- A value that starts with `=`, `+`, `-` or `@` gets a leading apostrophe (`'`), so a
  spreadsheet shows it as text instead of running it as a formula.

## Related

- [See how support is going with Insights](../insights/) explains each number.
