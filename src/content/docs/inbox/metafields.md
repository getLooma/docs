---
title: Keep details about customers with metafields
description: A metafield is a detail about a customer, such as their plan. Your own systems send it, and your team uses it in SLA targets, rules and filters.
sidebar:
  order: 14
---

A **metafield** is one detail about a customer, such as their plan or renewal date. Your own systems send
it, and your team sees it beside every conversation the customer has. You can then choose SLA targets by
it, filter the inbox by it, and use it in rules and macros.

Metafields are part of Looma. They aren't the metafields of your Shopify store, and Looma doesn't read
those.

When several customers share the same details, such as everyone in one team, use a
[metaobject](../metaobjects/) instead.

## Before you start

- To define, edit or delete a metafield, you need the admin role.
- Any member can see a customer's metafields and change a value by hand.

## Define a metafield

1. Go to **Settings → Metadata** and click **Define a metafield**.
2. Enter a **Name** of up to 60 characters. This is what your team sees.
3. Leave **Key** empty to use the one Looma makes from the name, or enter your own. Your systems send
   the value under this key.
4. Choose a **Type**. For a dropdown, enter its **Allowed values, one per line**.
5. Turn off **Show on conversations** if your team doesn't need to see it at a glance.
6. Click **Define metafield**.

| Type         | Holds                                     |
| ------------ | ----------------------------------------- |
| **Text**     | Up to 500 characters                      |
| **Number**   | A number, with decimals if you need them  |
| **Dropdown** | One of the values you allow, from 1 to 50 |
| **Date**     | A day                                     |

An organization has at most 50 metafields. The key and the type can't change later, so check them
before you save.

## Send the values

- **With the API:** set `metafields` on the customers and conversations you send, or use
  [`metafieldsSet`](../../api/mutations/metafields-set/) for a customer Looma already knows. See
  [Send data](../../api/send-data/#send-customer-details).
- **From your website's chat:** add `metafields` to the token of
  [a signed-in customer](../../integrations/identify-signed-in-customers/#send-details-about-the-customer).
- **By hand:** in a conversation, open the **Customer** tab, find **Customer details**, click **Show all** and edit the value.

The latest value wins, wherever it came from. The next time your system sends the metafield, it replaces a value
your team changed by hand.

## Send first, define later

You don't have to define a metafield before you send it. Looma keeps the value as text and shows it to your
team. To use it in SLA targets, rules, filters and macros, define it:

1. Go to **Settings → Metadata**. It's at the top of the list, marked **Not defined**.
2. Click its row, choose the type and save.

Values that fit the type are ready to use at once. Looma keeps the ones that don't, unused, until your system
sends them again.

## Where you can use metafields

- **SLA targets:** [choose a policy by customer data](../../quality/sla-targets/#choose-targets-by-customer-data).
- **Inbox:** [filter conversations](../filter-the-inbox/#filter-by-metadata).
- **Rules:** add a **Customer metafield** condition.
- **Macros:** [put the value in a reply](../macro-variables/#metadata).

## Edit or delete a metafield

Go to **Settings → Metadata** and click the metafield's row.

- Change the name, the description or a dropdown's allowed values, then click **Save**. A value in use can't be
  removed or renamed. Add a new one next to it.
- Click **Delete** to remove the definition. You choose whether to keep your customers' values as text or
  delete them too.
- A metafield in use can't be deleted. Looma names what uses it, so you can change that first.

## Related

- [Describe what customers share with metaobjects](../metaobjects/)
- [Record details about a conversation](../custom-fields/)
