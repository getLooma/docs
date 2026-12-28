---
title: Record details with fields and customer properties
description: Admins add conversation fields and customer properties in Settings, and any member fills them in from the Fields card of a conversation.
sidebar:
  order: 13
---

A **conversation field** records something about one conversation, such as an order size. A
**customer property** records something about the customer, such as their plan, and shows in every
conversation they have. Admins create both in **Settings → Fields and companies**. Any member then
fills them in from a conversation.

## Before you start

- To add, edit, archive or restore a field or a property, you need the admin role.
- Any member can fill in the values.

## Add a field or a property

1. Go to **Settings → Fields and companies**.
2. Under **Conversation fields** or **Customer properties**, enter a **Label** of up to 60
   characters. This is the name your team sees.
3. Leave **Key** empty to use the one Looma makes from the label, or enter your own. Macros and the
   [Looma API](../../api/) use the key.
4. Choose a **Type**. For a dropdown, enter its **Options**, separated by commas.
5. Click **Add field** or **Add property**.

| Type         | Holds                                     |
| ------------ | ----------------------------------------- |
| **Text**     | Up to 500 characters                      |
| **Number**   | A number, with decimals if you need them  |
| **Dropdown** | One of the options you list, from 1 to 50 |
| **Date**     | A day                                     |

An organization has at most 25 conversation fields and 50 customer properties in use. Archived ones
don't count. The key and the type can't change later, so check them before you add.

## Fill in a value

1. Open a conversation and find the **Fields** card beside it. The customer's properties are under
   **Customer**.
2. Enter or choose the value, then click **Save** next to it.

To clear a value, empty the box, or choose **None** in a dropdown, and click **Save**.

You can also fill in customer properties from your own systems with the
[`customerPropertiesSet`](../../api/mutations/customer-properties-set/) mutation of the Looma API.

## Edit or archive

- Click **Edit** to change the label or a dropdown's options. An option in use can't be removed or
  renamed. Add a new one next to it.
- Click **Archive** to stop using a field or a property. Values already recorded stay on their
  conversations and customers, and can't be changed. Click **Restore** to use it again.
- A property that an SLA policy uses can't be archived. Change or delete that policy first.

## Where you can use them

- **SLA targets:** [choose a policy by a customer property](../../quality/sla-targets/#choose-targets-by-customer-data),
  such as a plan or a membership tier.
- **Inbox:** [filter conversations](../filter-the-inbox/#filter-by-fields-and-companies) by up to
  three fields or properties.
- **Macros:** put a value in a reply with a [variable](../macro-variables/#fields-and-properties), or
  [set a conversation field](../manage-macros/#add-actions-to-a-macro) when the reply is sent.

## Related

- [Group customers into companies](../companies/).
