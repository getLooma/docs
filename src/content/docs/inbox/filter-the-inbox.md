---
sidebar:
  order: 1
title: Filter the inbox
description: Narrow the inbox with Status and the Filters panel; chips show what is on, and the filters stay in the page address so you can share them.
---

**Status** stays above the inbox list. Every other filter is behind the **Filters** button, which
shows how many filters you are using. The inbox opens on **Open** conversations. Your filters are
kept in the page address, so a reload, the back button and a link you share all show the same list.

## Use the filters

1. Click **Filters** above the list. On a phone, the panel fills the screen.
2. Choose a value in any filter. The list updates as soon as you choose.
3. Close the panel. Focus returns to the **Filters** button. Each filter in use shows as a chip under the bar.

To remove one filter, click the remove button on its chip. Click **Clear all** to remove every
filter; **Status** keeps the value you chose.

| Filter                   | Shows                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------- |
| **Status** (above list)  | Open, Pending, Resolved or Closed conversations, or **Any status**                    |
| **Channel**              | Conversations that arrived through one channel, such as **Chat widget**               |
| **Assignee**             | **Anyone**, conversations assigned to **Me**, or **Unassigned** ones                  |
| **Priority**             | Conversations with a priority from 1 up to the value you choose; 1 is the most urgent |
| **Tags**                 | Conversations that carry any of the tags you check, up to 10                          |
| **Customer risk**        | Conversations whose customer is at least at the risk level you choose                 |
| **Rating**               | Conversations with the satisfaction rating you choose                                 |
| **AI answers**           | Conversations by whether the AI answered them                                         |
| **Breaching soon**       | Conversations with an SLA target that is at risk and not missed yet                   |
| **Safety concerns only** | Conversations flagged with a safety concern                                           |
| **Metadata**             | Conversations by up to three fields, metafields or metaobject fields                  |
| **Issue** (chip only)    | Conversations in one issue, set from the issue's page                                 |

Filters combine: a conversation shows only when it matches every filter you set. When nothing
matches, the inbox says so; clear a filter to see more.

Conversations in [Spam](../spam-and-blocked-senders/) never show here, whatever the filters.

To find conversations by what was said, use the search box above the list. See
[Search conversations](../search-conversations/).

## Move between pages

The inbox shows as many conversations as fit your window. When more match, click **Next** and
**Previous** below the list. Changing a filter starts the list again from the first page.

To show a set number instead, choose **10** or **20** under **Rows**, or **Fit window** to go back.
Your choice is remembered in your browser and applies to Looma's other lists too, such as customers
and issues.

## Resize the columns

Drag the edge of a column heading to make the column wider or narrower. With the keyboard, focus
the edge and press <kbd>←</kbd> or <kbd>→</kbd>. Press <kbd>Enter</kbd> or double-click the edge
to return the column to its default width. Your widths are remembered for each organization on
the browser you use.

A long subject or issue title is shortened in the list. Hover over it to read it in full, or widen
the column. Text that already fits shows no tooltip.

## See where a conversation came from

The **Channel** column shows the icon and name of the channel each conversation arrived through,
such as **Chat widget** or **Email**. On a phone, the channel appears beside the time. The names
match the ones in the **Channel** filter. A conversation your team [logged by hand](../../getting-started/first-conversation/) shows **Logged**, not **Chat widget**. The **Channel** filter and **Insights** still count it under **Chat widget**.

## Filter by tags

1. Click **Filters**, then open **Tags**.
2. Check one or more tags. The inbox shows conversations that carry any of them.

Each chosen tag appears in the chips under the bar. Click the remove button on a chip to remove it
from the filter. See [Tag conversations](../tags/) to create tags and add them.

## Filter by priority

Choose **1 (most urgent)**, **1 to 3**, **1 to 5**, **1 to 10**, **1 to 15** or **1 to 25** in
**Priority**. Conversations without a priority are left out while this filter is on. Choose
**Any priority** to see them again.

Members set a conversation's priority, from 1 to 25, on the
[conversation page](../conversation-settings/), and a [macro](../macros/#apply-a-macros-actions)
can set it when a reply is sent. Its status and assignee are set the same ways.

## Filter by metadata

**Metadata** shows in the panel once your organization has a [conversation field](../custom-fields/), a
[metafield](../metafields/) or a [metaobject](../metaobjects/).

1. Under **Field**, choose what to filter by. A metaobject's fields are named after it, such as **Team →
   Tier**.
2. Choose a **Condition**, such as **is** or **is at least**, and enter the **Value**.
3. Click **Add condition**.

You can add up to three, and a conversation has to meet all of them.

## See the conversations of an issue

1. Open the issue.
2. Click **Open in inbox**.

The inbox shows every conversation in that issue, whatever its status, with a chip
naming the issue. Click the remove button on the chip to clear the issue filter.

## What happens next

To keep a set of filters, [save it as a view](../saved-views/). It then appears in the sidebar
under **Inbox**, with the number of conversations it matches.
