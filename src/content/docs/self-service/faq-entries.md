---
title: Write FAQ entries for the chat widget
description: Admins add FAQ entries under Self-service → FAQs, each a question with a plain-text answer, links and keywords that the chat widget shows to visitors.
sidebar:
  order: 2
---

Admins write the organization's FAQ entries under **Self-service → FAQs**. Each entry is a
question with a plain-text answer. The chat widget shows enabled entries to visitors, who can
search them before they write to your team.

## Before you start

- You need the admin role. Other members don't see **Self-service** in the sidebar.
- An organization has at most 100 FAQ entries.

## Add an FAQ entry

1. Click **Self-service** in the sidebar, then **FAQs**.
2. Click **Add FAQ entry**.
3. Enter the **Question**, up to 200 characters. For example, "What is your return window?"
4. Write the **Answer**, up to 2,000 characters. It is plain text: there is no formatting, and
   line breaks are kept. A counter under the field shows how many characters you used.
5. Optionally, click **Add link** to add up to three links under the answer. Each link needs a
   label of up to 80 characters and an address that starts with `https://`.
6. Optionally, enter **Keywords** separated by commas: up to 10, each up to 40 characters. The
   widget's search also matches these words, so add the words visitors use, such as "refund" for
   an entry about returns.
7. Tick **Suggested on the widget's home** to list the entry under **Popular questions** in the
   widget. Up to five entries can be suggested.
8. Leave **Enabled** ticked to show the entry in the widget.
9. Click **Add entry**.

The new entry goes to the end of the list. The list shows each entry's **Question**, whether it
is **Suggested** and **Enabled**, and when it was **Last edited**.

Looma refuses an entry it can't show safely and says which field to fix. For example, a link
whose address doesn't start with `https://`, or a sixth suggested entry.

## Change the order

Click the up or down arrow next to an entry to move it one place. The entries are listed in the
order the widget uses.

## Edit, turn off or delete an entry

- To edit an entry, click the pencil icon next to it, make your changes and click **Save entry**.
- To hide an entry from the widget without deleting it, edit it and untick **Enabled**. The list
  shows it as **Off**.
- To delete an entry, click the bin icon, then **Delete entry**. It disappears from the chat
  widget.

A published [flow](../flows/) keeps its own copy of each answer it shows. After you edit or
delete an entry, a flow that uses it shows the earlier answer until you publish the flow again.

## Related

- [Self-service in the chat widget](../chat-widget-self-service/): what visitors see, and the
  counts for each entry.
- [Build flows for the chat widget](../flows/) that lead visitors to an FAQ answer.
