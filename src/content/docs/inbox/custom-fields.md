---
title: Record details about a conversation with fields
description: Admins add conversation fields, such as an order size, in Settings. Any member fills them in beside a conversation, and macros can set them.
sidebar:
  order: 13
---

A **conversation field** records something about one conversation, such as an order size or a delivery
date. Admins add the fields in **Settings → Metadata**. Any member then fills them in from a conversation.

For a detail about the customer, which follows them into every conversation, use a
[metafield](../metafields/).

## Before you start

- To add, edit, archive or restore a field, you need the admin role.
- Any member can fill in the values.

## Add a field

1. Go to **Settings → Metadata**, open **Conversation fields** and click **Add a field**.
2. Enter a **Label** of up to 60 characters. This is the name your team sees.
3. Leave **Key** empty to use the one Looma makes from the label, or enter your own. Macros and the
   [Looma API](../../api/) use the key.
4. Choose a **Type**. For a dropdown, enter its **Options, one per line**.
5. Click **Add field**.

| Type         | Holds                                     |
| ------------ | ----------------------------------------- |
| **Text**     | Up to 500 characters                      |
| **Number**   | A number, with decimals if you need them  |
| **Dropdown** | One of the options you list, from 1 to 50 |
| **Date**     | A day                                     |

An organization has at most 25 conversation fields in use. Archived ones don't count. The key and the
type can't change later, so check them before you add.

## Fill in a value

1. Open a conversation and click the **Fields** tab beside the messages.
2. Enter or choose the value, then click **Save** next to it.

To clear a value, empty the box, or choose **None** in a dropdown, and click **Save**.

## Edit or archive

Go to **Settings → Metadata**, open **Conversation fields** and click the field's row.

- Change the label or a dropdown's options, then click **Save**. An option in use can't be removed or
  renamed. Add a new one next to it.
- Click **Archive** to stop using a field. Values already recorded stay on their conversations, and
  can't be changed. To use it again, click its row, then **Restore**.

## Where you can use them

- **Inbox:** [filter conversations](../filter-the-inbox/#filter-by-metadata) by up to three fields.
- **Macros:** put a value in a reply with a [variable](../macro-variables/#metadata), or
  [set a field](../manage-macros/#add-actions-to-a-macro) when the reply is sent.

## Related

- [Keep details about customers with metafields](../metafields/)
- [Describe what customers share with metaobjects](../metaobjects/)
